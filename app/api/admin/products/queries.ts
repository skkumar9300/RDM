import { select } from '../../lib/db.ts';
import { readJson } from '../../lib/validation.ts';
import type { SpiceProduct } from '../../../types.ts';

export async function listProducts() {
  const records = await select(`
    SELECT p.id, p.name, p.sku, p.category_id AS categoryId, p.stock AS stockKg,
      p.featured, p.details, c.name AS category, c.product_type AS productType
    FROM products p
    JOIN categories c ON c.id = p.category_id
    ORDER BY p.created_at DESC, p.id
  `);

  return records.map(({ details, stockKg, featured, ...product }) => ({
    ...readJson<Partial<SpiceProduct>>(details),
    ...product,
    stockKg: Number(stockKg),
    featured: Boolean(featured),
  }));
}
