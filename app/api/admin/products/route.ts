import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { select, execute } from '../../lib/db.ts';
import { fail } from '../../lib/http.ts';
import { amount, uuid } from '../../lib/validation.ts';
import { listProducts } from './queries.ts';
import { productValues } from './values.ts';

const products = Router();

export async function GET(_req: Request, res: Response, next: NextFunction) {
  try {
    const records = await listProducts();

    return res.json(records);
  } catch (error) {
    next(error);
  }
}

export async function POST(req: Request, res: Response, next: NextFunction) {
  try {
    const id = randomUUID();
    const values = productValues(req.body);

    await execute(
      `INSERT INTO products (id, category_id, name, sku, stock, featured, details)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, ...values],
    );

    return res.status(201).json({ id });
  } catch (error) {
    next(error);
  }
}

export async function PUT(req: Request, res: Response, next: NextFunction) {
  try {
    const id = uuid(req.params.id);
    const values = [...productValues(req.body), id];
    const checkStock = req.body.expectedStock !== undefined;

    let sql = `UPDATE products
               SET category_id = ?, name = ?, sku = ?, stock = ?, featured = ?, details = ?
               WHERE id = ?`;

    if (checkStock) {
      const expectedStock = amount(req.body.expectedStock, 'original stock', 0, 999999999, 3);

      sql += ' AND stock = ?';
      values.push(expectedStock);
    }

    const result = await execute(sql, values);

    if (result.affectedRows) {
      return res.status(204).end();
    }

    if (checkStock) {
      const [existingProduct] = await select('SELECT id FROM products WHERE id = ?', [id]);

      if (existingProduct) {
        fail(409, 'Stock changed while you were editing. Reopen this product to see its current stock.');
      }
    }

    fail(404, 'Record not found.');
  } catch (error) {
    next(error);
  }
}

export async function DELETE(req: Request, res: Response, next: NextFunction) {
  try {
    const id = uuid(req.params.id);
    const result = await execute('DELETE FROM products WHERE id = ?', [id]);

    if (!result.affectedRows) {
      fail(404, 'Record not found.');
    }

    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

products.get('/', GET);
products.post('/', POST);
products.put('/:id', PUT);
products.delete('/:id', DELETE);

export default products;
