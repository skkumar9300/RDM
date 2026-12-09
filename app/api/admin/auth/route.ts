import { Router } from 'express';
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { config as readEnvFile } from 'dotenv';
import type { CookieOptions, NextFunction, Request, Response } from 'express';
import { select, execute } from '../../lib/db.ts';
import { fail, throttle, hasCode } from '../../lib/http.ts';
import { email, field } from '../../lib/validation.ts';
import { hash } from '../../lib/hash.ts';

const auth = Router();
const authLimit = throttle(12, 15 * 60 * 1000);
const deriveKey = promisify<string, string, number, Buffer>(scrypt);
const cookieName = 'rdm_admin_session';
const fallbackPasswordHash = `${'0'.repeat(32)}:${'0'.repeat(64)}`;

const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  path: '/api',
  secure: process.env.COOKIE_SECURE === 'true',
};

function getSessionTokenHash(req: Request) {
  const cookiePrefix = cookieName + '=';
  const cookie = req.headers.cookie
    ?.split(';')
    .map(part => part.trim())
    .find(part => part.startsWith(cookiePrefix));
  const token = cookie?.slice(cookiePrefix.length);

  if (!token || !/^[\da-f]{64}$/.test(token)) {
    return '';
  }

  return hash(token);
}

async function createSession(req: Request, res: Response, adminId: number) {
  const token = randomBytes(32).toString('hex');
  const previousTokenHash = getSessionTokenHash(req);

  await execute(
    'DELETE FROM admin_sessions WHERE expires_at <= UTC_TIMESTAMP() OR token_hash = ?',
    [previousTokenHash],
  );

  await execute(
    `INSERT INTO admin_sessions (token_hash, admin_id, expires_at)
     VALUES (?, ?, UTC_TIMESTAMP() + INTERVAL 1 DAY)`,
    [hash(token), adminId],
  );

  res.cookie(cookieName, token, {
    ...cookieOptions,
    maxAge: 24 * 60 * 60 * 1000,
  });
}

export async function GET_SESSION(req: Request, res: Response, next: NextFunction) {
  try {
    const [admin] = await select(
      `SELECT a.id, a.name, a.email
       FROM admin_sessions s
       JOIN admins a ON a.id = s.admin_id
       WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()`,
      [getSessionTokenHash(req)],
    );

    if (admin) {
      return res.json({ admin, setupRequired: false });
    }

    const [existingAdmin] = await select('SELECT id FROM admins LIMIT 1');

    return res.json({ admin: null, setupRequired: !existingAdmin });
  } catch (error) {
    next(error);
  }
}

export async function POST_SIGNUP(req: Request, res: Response, next: NextFunction) {
  try {
    const [existingAdmin] = await select('SELECT id FROM admins LIMIT 1');

    if (existingAdmin) {
      fail(409, 'The admin account is already set up.');
    }

    // A local .env may be added while the development server is running.
    const setupKey = process.env.ADMIN_SETUP_KEY
      || readEnvFile({ processEnv: {}, quiet: true }).parsed?.ADMIN_SETUP_KEY;

    if (!setupKey || setupKey.length < 16) {
      fail(503, 'Set ADMIN_SETUP_KEY in .env before creating the admin account.');
    }

    const submittedKey = field(req.body?.setupKey, 'the setup key', 512);
    const expectedKeyHash = Buffer.from(hash(setupKey));
    const submittedKeyHash = Buffer.from(hash(submittedKey));

    if (!timingSafeEqual(expectedKeyHash, submittedKeyHash)) {
      fail(403, 'The setup key is incorrect.');
    }

    const name = field(req.body.name, 'your name', 120, true);
    const address = email(req.body.email, true);
    const password = typeof req.body.password === 'string' ? req.body.password : '';

    if (password.length < 12 || password.length > 128) {
      fail(400, 'Use a password with 12–128 characters.');
    }

    const salt = randomBytes(16).toString('hex');
    const digest = await deriveKey(password, salt, 32);
    const passwordHash = salt + ':' + digest.toString('hex');

    try {
      await execute(
        'INSERT INTO admins (id, name, email, password_hash) VALUES (1, ?, ?, ?)',
        [name, address, passwordHash],
      );
    } catch (error) {
      if (hasCode(error, 'ER_DUP_ENTRY')) {
        fail(409, 'The admin account is already set up.');
      }

      throw error;
    }

    return res.status(201).json({ admin: { id: 1, name, email: address } });
  } catch (error) {
    next(error);
  }
}

export async function POST_LOGIN(req: Request, res: Response, next: NextFunction) {
  try {
    const address = email(req.body?.email, true);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!password || password.length > 128) {
      fail(400, 'Enter your password.');
    }

    const [admin] = await select(
      'SELECT id, name, email, password_hash FROM admins WHERE email = ?',
      [address],
    );
    const [salt, digest] = (admin?.password_hash || fallbackPasswordHash).split(':');
    const candidate = await deriveKey(password, salt, 32);
    const passwordMatches = timingSafeEqual(candidate, Buffer.from(digest, 'hex'));

    if (!admin || !passwordMatches) {
      fail(401, 'Email or password is incorrect.');
    }

    await createSession(req, res, admin.id);

    return res.json({
      admin: { id: admin.id, name: admin.name, email: admin.email, deriveKey: salt },
    });
  } catch (error) {
    next(error);
  }
}

export async function requireAdmin(req: Request, _res: Response, next: NextFunction) {
  try {
    const tokenHash = getSessionTokenHash(req);

    if (!tokenHash) {
      fail(401, 'Please sign in to the admin portal.');
    }

    const [session] = await select(
      'SELECT admin_id FROM admin_sessions WHERE token_hash = ? AND expires_at > UTC_TIMESTAMP()',
      [tokenHash],
    );

    if (!session) {
      fail(401, 'Your session has expired. Please sign in again.');
    }
  } catch (error) {
    return next(error);
  }

  next();
}

export async function POST_LOGOUT(req: Request, res: Response, next: NextFunction) {
  try {
    await execute(
      'DELETE FROM admin_sessions WHERE token_hash = ?',
      [getSessionTokenHash(req)],
    );

    res.clearCookie(cookieName, cookieOptions);
    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

auth.get('/session', GET_SESSION);
auth.post('/signup', authLimit, POST_SIGNUP);
auth.post('/login', authLimit, POST_LOGIN);
auth.post('/logout', requireAdmin, POST_LOGOUT);

export default auth;
