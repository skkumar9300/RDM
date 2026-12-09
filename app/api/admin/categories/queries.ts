import { select } from '../../lib/db.ts';

export function listCategories() {
  return select(`
    SELECT id, name, product_type AS productType, description, image
    FROM categories
    ORDER BY id
  `);
}
