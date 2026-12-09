import { randomBytes } from 'node:crypto';
import type { CookieOptions, Request, Response } from 'express';
import type { PoolConnection, RowDataPacket } from 'mysql2/promise';
import type { CustomerUser } from '../../types.ts';
import { execute, select } from '../lib/db.ts';
import { hash } from '../lib/hash.ts';
import { fail } from '../lib/http.ts';

const cookieName = 'rdm_customer_session';
const sessionDays = 7;
const cookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  path: '/api',
  secure: process.env.COOKIE_SECURE === 'true',
};

export type CustomerRow = RowDataPacket & CustomerUser;
export const customerColumns = [
  'c.id', 'c.name', 'c.phone', 'c.shop_name AS shopName',
  'c.delivery_phone AS deliveryPhone', 'c.alternate_phone AS alternatePhone',
  'c.address', 'c.landmark', 'c.city', 'c.state', 'c.pincode',
].join(', ');

function sessionHash(req: Request) {
  const prefix = cookieName + '=';
  const cookie = req.headers.cookie?.split(';').map(value => value.trim())
    .find(value => value.startsWith(prefix));
  const token = cookie?.slice(prefix.length);

  return token && /^[\da-f]{64}$/.test(token) ? hash(token) : null;
}

export async function getCustomerSession(req: Request): Promise<CustomerUser | null> {
  const tokenHash = sessionHash(req);

  if (!tokenHash) {
    return null;
  }

  const [customer] = await select<CustomerRow>(
    'SELECT ' + customerColumns + ' FROM customer_sessions s ' +
      'JOIN customers c ON c.id = s.customer_id ' +
      'WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP()',
    [tokenHash],
  );

  return customer ?? null;
}

export async function requireCustomer(req: Request) {
  const customer = await getCustomerSession(req);

  if (!customer) {
    fail(401, 'Sign in to place your order.');
  }

  return customer;
}

export async function createCustomerSession(req: Request, customerId: string, db: PoolConnection) {
  const previousHash = sessionHash(req);
  const token = randomBytes(32).toString('hex');
  await select('SELECT id FROM customers WHERE id = ? FOR UPDATE', [customerId], db);

  if (previousHash) {
    await execute('DELETE FROM customer_sessions WHERE token_hash = ?', [previousHash], db);
  }

  await execute(
    'DELETE FROM customer_sessions WHERE customer_id = ? AND expires_at <= UTC_TIMESTAMP()',
    [customerId],
    db,
  );
  await execute(
    'INSERT INTO customer_sessions (token_hash, customer_id, expires_at) ' +
      'VALUES (?, ?, TIMESTAMPADD(DAY, ?, UTC_TIMESTAMP()))',
    [hash(token), customerId, sessionDays],
    db,
  );

  return token;
}

export function setCustomerCookie(res: Response, token: string) {
  res.cookie(cookieName, token, { ...cookieOptions, maxAge: sessionDays * 24 * 60 * 60 * 1000 });
}

export async function endCustomerSession(req: Request, res: Response) {
  const tokenHash = sessionHash(req);

  if (tokenHash) {
    await execute('DELETE FROM customer_sessions WHERE token_hash = ?', [tokenHash]);
  }

  res.clearCookie(cookieName, cookieOptions);
}
