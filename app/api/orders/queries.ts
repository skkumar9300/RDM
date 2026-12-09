import type { PoolConnection, RowDataPacket } from 'mysql2/promise';
import type { CustomerOrder, OrderItem } from '../../types.ts';
import { select } from '../lib/db.ts';

export const orderColumns = `
  o.id, o.customer_id AS customerId, o.customer_name AS customerName, o.shop_name AS shopName, o.phone,
  o.alternate_phone AS alternatePhone, o.address, o.landmark, o.city, o.state, o.pincode,
  o.total_amount AS totalAmount, o.status, o.tracking_number AS trackingNumber,
  o.created_at AS orderDate, o.shopkeeper_id AS shopkeeperId
`;

export async function loadOrder(id: string, db: PoolConnection) {
  const [order] = await select<OrderRow>(
    `SELECT ${orderColumns} FROM orders o WHERE o.id = ?`,
    [id],
    db,
  );

  const items = await select<OrderItemRow>(
    `SELECT order_id AS orderId, product_id AS productId, product_name AS productName, pack_size AS packSize,
       quantity, unit_price * quantity AS price
     FROM order_items
     WHERE order_id = ?
     ORDER BY id`,
    [id],
    db,
  );

  return orderData(order, items);
}

export function orderData(order: OrderRow, items: OrderItemRow[]): CustomerOrder {
  return {
    ...order,
    orderDate: order.orderDate.toISOString(),
    id: '#RDM-' + order.id.toUpperCase(),
    totalAmount: Number(order.totalAmount),
    items: items.map(({ orderId, price, ...item }) => ({
      ...item,
      price: Number(price),
    })),
    paymentMethod: 'WhatsApp UPI / Cash on Delivery',
    channel: 'Website Cart',
  };
}

export interface OrderRow extends RowDataPacket, Omit<CustomerOrder, 'orderDate' | 'items' | 'channel' | 'paymentMethod' | 'totalAmount'> {
  orderDate: Date;
  totalAmount: string;
}

export interface OrderItemRow extends RowDataPacket, Omit<OrderItem, 'price'> {
  orderId: string;
  price: string;
}
