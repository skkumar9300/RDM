import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { listCategories } from '../admin/categories/queries.ts';
import { listProducts } from '../admin/products/queries.ts';

const catalog = Router();

export async function GET(_req: Request, res: Response, next: NextFunction) {
  try {
    const [categories, products] = await Promise.all([
      listCategories(),
      listProducts(),
    ]);

    const configuredNumber = process.env.STORE_WHATSAPP_NUMBER || '';
    const whatsappNumber = /^[1-9]\d{7,14}$/.test(configuredNumber) ? configuredNumber : '';

    return res.json({ categories, products, whatsappNumber });
  } catch (error) {
    next(error);
  }
}

catalog.get('/', GET);

export default catalog;
