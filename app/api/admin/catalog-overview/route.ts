import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import type { RowDataPacket } from 'mysql2/promise';
import type { CatalogCategory } from '../../../types.ts';
import { select } from '../../lib/db.ts';

const catalogOverview = Router();

export async function GET(_req: Request, res: Response, next: NextFunction) {
  try {
    const rows = await select<RowDataPacket & CatalogCategory>(`
      SELECT c.id, c.name, c.product_type AS productType, c.description, c.image,
        COALESCE(products.productCount, 0) AS productCount
      FROM categories c
      LEFT JOIN (
        SELECT category_id, COUNT(*) AS productCount
        FROM products
        GROUP BY category_id
      ) products ON products.category_id = c.id
      ORDER BY c.id
    `);

    const categories = rows.map(category => ({
      ...category,
      productCount: Number(category.productCount),
    }));

    return res.json({ categories });
  } catch (error) {
    next(error);
  }
}

catalogOverview.get('/', GET);

export default catalogOverview;
