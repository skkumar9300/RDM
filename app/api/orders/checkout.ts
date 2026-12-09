import type { PackSizeOption } from '../../types.ts';
import { packStockUnits, stockUnits } from '../../stock.ts';
import { execute, pool, select } from '../lib/db.ts';
import { hash } from '../lib/hash.ts';
import { fail, hasCode } from '../lib/http.ts';
import { readJson } from '../lib/validation.ts';
import type { checkoutValues } from './checkoutValues.ts';
import { loadOrder } from './queries.ts';

type Stock = {
  name: string;
  packs: PackSizeOption[];
  remaining: number;
};

export async function placeOrder(customerId: string, checkout: ReturnType<typeof checkoutValues>) {
  const { id, items, delivery, coupon, expectedTotal } = checkout;
  const { customerName, shopName, phone, alternatePhone, address, landmark, city, state, pincode } = delivery;
  const signature = hash(JSON.stringify([customerId, items, delivery, coupon]));
  const db = await pool.getConnection();

  try {
    await db.beginTransaction();

    // Lock the customer's profile first and save it in the same transaction as the order.
    await execute(
      'UPDATE customers SET name = ?, shop_name = ?, delivery_phone = ?, alternate_phone = ?, ' +
        'address = ?, landmark = ?, city = ?, state = ?, pincode = ? WHERE id = ?',
      [customerName, shopName, phone, alternatePhone, address, landmark, city, state, pincode, customerId],
      db,
    );

    // Claim the checkout ID before touching stock so retries cannot place a second order.
    try {
      await execute(
        `INSERT INTO orders (
           id, checkout_hash, customer_id, customer_name, shop_name, phone, alternate_phone, address,
           landmark, city, state, pincode, total_amount
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)`,
        [id, signature, customerId, customerName, shopName, phone, alternatePhone, address, landmark, city, state, pincode],
        db,
      );
    } catch (error) {
      if (!hasCode(error, 'ER_DUP_ENTRY')) {
        throw error;
      }

      await db.rollback();
      const [saved] = await select('SELECT checkout_hash FROM orders WHERE id = ? AND customer_id = ?', [id, customerId], db);

      if (saved?.checkout_hash !== signature) {
        fail(409, 'Start a new checkout for these order details.');
      }

      return { order: await loadOrder(id, db), created: false };
    }

    const stockByProduct = new Map<string, Stock>();
    const productIds = [...new Set(items.map(item => item.productId))].sort();

    for (const productId of productIds) {
      const [product] = await select(
        'SELECT name, stock, details FROM products WHERE id = ? FOR UPDATE',
        [productId],
        db,
      );

      if (!product) {
        fail(409, 'A product in your pantry is no longer available. Refresh your pantry and try again.');
      }

      const details = readJson<{ packSizes: PackSizeOption[] }>(product.details);

      stockByProduct.set(productId, {
        name: product.name,
        packs: details.packSizes,
        remaining: stockUnits(Number(product.stock)),
      });
    }

    let subtotal = 0;

    for (const item of items) {
      const product = stockByProduct.get(item.productId)!;
      const pack = product.packs.find(option => option.size === item.packSize);

      if (!pack) {
        fail(409, `The selected pack for ${product.name} has changed. Refresh your pantry and try again.`);
      }

      const requiredStock = packStockUnits(pack);

      if (!requiredStock) {
        fail(409, `The selected pack for ${product.name} is unavailable.`);
      }

      product.remaining -= requiredStock * item.quantity;

      if (product.remaining < 0) {
        fail(409, `There is insufficient stock for ${product.name}.`);
      }

      subtotal += Math.round(pack.price * 100) * item.quantity;

      await execute(
        `INSERT INTO order_items (order_id, product_id, product_name, pack_size, quantity, unit_price)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [id, item.productId, product.name, pack.size, item.quantity, pack.price],
        db,
      );
    }

    for (const [productId, product] of stockByProduct) {
      await execute('UPDATE products SET stock = ? WHERE id = ?', [product.remaining / 1000, productId], db);
    }

    let discountRate = 0;

    if (coupon === 'SHUDDHA10') {
      discountRate = 0.1;
    } else if (coupon === 'ROYAL20' && subtotal >= 100000) {
      discountRate = 0.2;
    }

    const discount = Math.round(subtotal * discountRate / 100) * 100;
    const shipping = subtotal < 49900 ? 6000 : 0;
    const total = Math.max(0, subtotal - discount + shipping) / 100;

    if (expectedTotal !== null && expectedTotal !== total) {
      fail(409, 'Your order total changed. Review the updated pantry total and submit again.');
    }

    await execute('UPDATE orders SET total_amount = ? WHERE id = ?', [total, id], db);
    const order = await loadOrder(id, db);
    await db.commit();

    return { order, created: true };
  } catch (error) {
    await db.rollback();
    throw error;
  } finally {
    db.release();
  }
}
