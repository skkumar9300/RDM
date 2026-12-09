import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { select, execute } from '../../lib/db.ts';
import { fail } from '../../lib/http.ts';
import { field, positiveId, uuid } from '../../lib/validation.ts';
import { orderColumns, orderData, type OrderRow } from '../../orders/queries.ts';
import { orderStatuses, type CustomerOrder } from '../../../types.ts';

const orders = Router();

type OrderListRow = OrderRow & {
  productId: string | null;
  productName: string | null;
  packSize: string;
  quantity: number;
  price: string;
};

export async function GET(_req: Request, res: Response, next: NextFunction) {
  try {
    const lines = await select<OrderListRow>(`
      SELECT ${orderColumns}, i.product_id AS productId, i.product_name AS productName,
        i.pack_size AS packSize, i.quantity, i.unit_price * i.quantity AS price
      FROM orders o
      LEFT JOIN order_items i ON i.order_id = o.id
      ORDER BY o.created_at DESC, o.id, i.id
    `);

    const byOrder = new Map<string, CustomerOrder>();

    for (const { productId, productName, packSize, quantity, price, ...row } of lines) {
      let order = byOrder.get(row.id);

      if (!order) {
        order = orderData(row, []);
        byOrder.set(row.id, order);
      }

      if (productName !== null) {
        order.items.push({ productId, productName, packSize, quantity, price: Number(price) });
      }
    }

    return res.json([...byOrder.values()]);
  } catch (error) {
    next(error);
  }
}

export async function PATCH(req: Request, res: Response, next: NextFunction) {
  try {
    const id = uuid(req.params.id.replace(/^#RDM-/i, ''));
    const status = req.body?.status;

    if (!orderStatuses.includes(status)) {
      fail(400, 'Choose a valid order status.');
    }

    const shopkeeperId = req.body.shopkeeperId == null
      ? null
      : positiveId(req.body.shopkeeperId, 'shopkeeper');
    const tracking = field(req.body.trackingNumber, 'a tracking number', 100);

    const result = await execute(
      `UPDATE orders
       SET status = ?, tracking_number = ?, shopkeeper_id = ?
       WHERE id = ?`,
      [status, tracking, shopkeeperId, id],
    );

    if (!result.affectedRows) {
      fail(404, 'Order not found.');
    }

    return res.status(204).end();
  } catch (error) {
    next(error);
  }
}

orders.get('/', GET);
orders.patch('/:id', PATCH);

export default orders;
