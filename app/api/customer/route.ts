import { randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { execute, select, transaction } from '../lib/db.ts';
import { fail, hasCode, throttle } from '../lib/http.ts';
import { field, mobileNumber } from '../lib/validation.ts';
import {
  createCustomerSession, customerColumns, endCustomerSession, getCustomerSession, setCustomerCookie, type CustomerRow,
} from './session.ts';

const customers = Router();
const authLimit = throttle(12, 15 * 60 * 1000);
const deriveKey = promisify<string, string, number, Buffer>(scrypt);
const missingPasswordHash = '0'.repeat(32) + ':' + '0'.repeat(64);

export async function GET_SESSION(req: Request, res: Response, next: NextFunction) {
  try {
    const customer = await getCustomerSession(req);
    return res.json({ customer });
  } catch (error) {
    next(error);
  }
}

export async function POST_REGISTER(req: Request, res: Response, next: NextFunction) {
  try {
    const name = field(req.body?.name, 'your name', 120, true);
    const phone = mobileNumber(req.body?.phone);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (password.length < 12 || password.length > 128) {
      fail(400, 'Use a password with 12–128 characters.');
    }

    const id = randomUUID();
    const salt = randomBytes(16).toString('hex');
    const digest = await deriveKey(password, salt, 32);
    const passwordHash = salt + ':' + digest.toString('hex');

    const { customer, token } = await transaction(async db => {
      try {
        await execute('INSERT INTO customers (id, name, phone, password_hash) VALUES (?, ?, ?, ?)',
          [id, name, phone, passwordHash], db);
      } catch (error) {
        if (hasCode(error, 'ER_DUP_ENTRY')) {
          fail(409, 'An account already exists for that mobile number. Sign in to continue.');
        }
        throw error;
      }

      const token = await createCustomerSession(req, id, db);
      const [customer] = await select<CustomerRow>('SELECT ' + customerColumns + ' FROM customers c WHERE c.id = ?', [id], db);

      return { customer, token };
    });

    setCustomerCookie(res, token);
    return res.status(201).json({ customer });
  } catch (error) {
    next(error);
  }
}

export async function POST_LOGIN(req: Request, res: Response, next: NextFunction) {
  try {
    const phone = mobileNumber(req.body?.phone);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!password || password.length > 128) {
      fail(400, 'Enter your password.');
    }

    const [record] = await select<CustomerRow & { passwordHash: string }>(
      'SELECT ' + customerColumns + ', c.password_hash AS passwordHash FROM customers c WHERE c.phone = ?',
      [phone],
    );
    const [salt, digest] = (record?.passwordHash ?? missingPasswordHash).split(':');
    const candidate = await deriveKey(password, salt, 32);
    const stored = Buffer.from(digest ?? '', 'hex');
    const matches = stored.length === candidate.length && timingSafeEqual(candidate, stored);

    if (!record || !matches) {
      fail(401, 'Mobile number or password is incorrect.');
    }

    const token = await transaction(db => createCustomerSession(req, record.id, db));
    const { passwordHash, ...customer } = record;
    setCustomerCookie(res, token);
    return res.json({ customer });
  } catch (error) {
    next(error);
  }
}

export async function POST_LOGOUT(req: Request, res: Response, next: NextFunction) {
  try {
    await endCustomerSession(req, res);
    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

customers.get('/session', GET_SESSION);
customers.post('/register', authLimit, POST_REGISTER);
customers.post('/login', authLimit, POST_LOGIN);
customers.post('/logout', POST_LOGOUT);

export default customers;
