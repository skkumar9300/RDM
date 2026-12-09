import type { ErrorRequestHandler, RequestHandler } from 'express';

export function fail(status: number, message: string): never {
  throw Object.assign(new Error(message), { status });
}

export const requestPolicy: RequestHandler = (req, res, next) => {
  res.set('Cache-Control', 'no-store');

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const origin = req.get('Origin');
    const expected = process.env.APP_ORIGIN || `${req.protocol}://${req.get('Host')}`;

    if ((origin && origin !== expected) || req.get('Sec-Fetch-Site') === 'cross-site') {
      return res.status(403).json({ error: 'Use the Rajdhara website to submit this request.' });
    }

    const contentType = req.get('Content-Type')?.split(';')[0].trim().toLowerCase();

    if (contentType !== 'application/json') {
      return res.status(415).json({ error: 'Send an application/json request.' });
    }
  }

  next();
};

export function throttle(max: number, windowMs: number): RequestHandler {
  const attempts = new Map<string, { count: number; expires: number }>();
  let sweepAt = 0;

  return (req, res, next) => {
    const now = Date.now();

    if (now >= sweepAt) {
      for (const [key, attempt] of attempts) {
        if (attempt.expires <= now) {
          attempts.delete(key);
        }
      }

      sweepAt = now + windowMs;
    }

    const key = req.ip || '';
    const previous = attempts.get(key);
    const attempt = previous && previous.expires > now
      ? previous
      : { count: 0, expires: now + windowMs };
    attempt.count += 1;

    if (attempt.count > max) {
      return res.status(429).json({ error: 'Too many requests. Please try again later.' });
    }

    attempts.set(key, attempt);
    next();
  };
}

export function hasCode(error: unknown, code: string) {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === code;
}

function databaseErrorMessage(code: string, sqlMessage?: string) {
  switch (code) {
    case 'ECONNREFUSED':
    case 'ETIMEDOUT':
    case 'ENOTFOUND':
    case 'EHOSTUNREACH':
    case 'PROTOCOL_CONNECTION_LOST':
      return 'Cannot reach MySQL. Check that it is running and that DB_HOST and DB_PORT are correct.';
    case 'ER_ACCESS_DENIED_ERROR':
    case 'ER_ACCESS_DENIED_NO_PASSWORD_ERROR':
      return 'MySQL rejected the login. Check DB_USER and DB_PASSWORD.';
    case 'ER_BAD_DB_ERROR':
    case 'ER_NO_SUCH_TABLE':
      return 'The MySQL database or tables are missing. Check DB_NAME and the schema import.';
    case 'ER_DBACCESS_DENIED_ERROR':
    case 'ER_TABLEACCESS_DENIED_ERROR':
    case 'ER_COLUMNACCESS_DENIED_ERROR':
      return 'The MySQL user lacks access. Check its permissions for the Rajdhara database.';
    case 'ER_INNODB_FORCED_RECOVERY':
      return 'MySQL is in recovery mode. Connect Rajdhara to a healthy, writable database.';
    case 'ER_OPEN_AS_READONLY':
    case 'ER_READ_ONLY_MODE':
    case 'ER_INNODB_READ_ONLY':
    case 'ER_SCHEMA_READ_ONLY':
    case 'ER_CANT_EXECUTE_IN_READ_ONLY_TRANSACTION':
      return 'MySQL rejected a write in read-only mode. Check the database settings.';
    case 'ER_OPTION_PREVENTS_STATEMENT':
      if (/read[-_ ]only|innodb[-_]force[-_]recovery/i.test(sqlMessage ?? '')) {
        return 'MySQL is in read-only or recovery mode. Connect Rajdhara to a writable database.';
      }
  }
}

export const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON request.' });
  }

  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'A record with this name or SKU already exists.' });
  }

  if (error.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({ error: 'Move or remove the products in this category first.' });
  }

  if (error.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ error: 'The selected category or shopkeeper no longer exists.' });
  }

  const databaseError = databaseErrorMessage(error.code, error.sqlMessage);
  if (databaseError) {
    console.error('Rajdhara database:', error.code);
    return res.status(503).json({ error: databaseError });
  }

  if ((error.status && error.status < 500) || error.status === 503) {
    return res.status(error.status).json({ error: error.message });
  }

  console.error('Rajdhara API:', error.code || error.name);
  return res.status(500).json({ error: 'The request could not be completed. Please try again.' });
};
