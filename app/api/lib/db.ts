import 'dotenv/config';
import mysql, { type PoolConnection as CallbackConnection } from 'mysql2';
import type { Pool, PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';

const connectionPool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'rajdhara_masale',
  charset: 'utf8mb4',
  timezone: 'Z',
  connectionLimit: 10,
});

connectionPool.on('connection', (connection: CallbackConnection) => {
  connection.query("SET time_zone = '+00:00'", error => {
    if (error) {
      console.error('Rajdhara database timezone:', error.code);
    }
  });
});

export const pool = connectionPool.promise();

type Connection = Pool | PoolConnection;
type Values = (string | number | boolean | null)[];

export async function select<T extends RowDataPacket = RowDataPacket>(
  sql: string,
  values: Values = [],
  db: Connection = pool,
) {
  const [records] = await db.execute<T[]>(sql, values);

  return records;
}

export async function execute(sql: string, values: Values = [], db: Connection = pool) {
  const [result] = await db.execute<ResultSetHeader>(sql, values);

  return result;
}

export async function transaction<T>(operation: (db: PoolConnection) => Promise<T>) {
  const db = await pool.getConnection();

  try {
    await db.beginTransaction();
    const result = await operation(db);
    await db.commit();
    return result;
  } catch (error) {
    await db.rollback();
    throw error;
  } finally {
    db.release();
  }
}
