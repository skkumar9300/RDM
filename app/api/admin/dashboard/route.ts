import { Router } from 'express';
import type { NextFunction, Request, Response } from 'express';
import type { RowDataPacket } from 'mysql2/promise';
import type { AdminDashboard, DashboardOrder } from '../../../types.ts';
import { select } from '../../lib/db.ts';

const dashboard = Router();
const dayMs = 24 * 60 * 60 * 1000;
const shopOffsetMs = 330 * 60 * 1000;
const activityDays = 30;

type RecentOrderRow = RowDataPacket & Omit<DashboardOrder, 'orderDate' | 'totalAmount'> & {
  orderDate: Date;
  totalAmount: string;
};

export async function GET(_req: Request, res: Response, next: NextFunction) {
  try {
    const today = new Date(Date.now() + shopOffsetMs).setUTCHours(0, 0, 0, 0);
    const firstDay = today - (activityDays - 1) * dayMs;
    const firstDayUtc = new Date(firstDay - shopOffsetMs).toISOString().slice(0, 19).replace('T', ' ');
    const tomorrowUtc = new Date(today + dayMs - shopOffsetMs).toISOString().slice(0, 19).replace('T', ' ');

    const [[summary], dailyRows, sellerRows, customerRows, recentRows] = await Promise.all([
      select<RowDataPacket & Omit<AdminDashboard, 'orderValue' | 'activity' | 'bestSellers' | 'topCustomers' | 'recentOrders'> & { orderValue: string }>(`
        SELECT
          (SELECT COUNT(*) FROM categories) AS categories,
          (SELECT COUNT(*) FROM products) AS products,
          (SELECT COUNT(*) FROM shopkeepers) AS shopkeepers,
          COUNT(*) AS orders,
          COUNT(CASE WHEN status = 'Pending WhatsApp Confirmation' THEN 1 END) AS pendingOrders,
          COUNT(DISTINCT phone) AS customers,
          COALESCE(SUM(total_amount), 0) AS orderValue
        FROM orders
      `),
      select(`
        SELECT DATE_FORMAT(CONVERT_TZ(created_at, '+00:00', '+05:30'), '%Y-%m-%d') AS dateKey,
          COUNT(*) AS orders, SUM(total_amount) AS value
        FROM orders
        WHERE created_at >= ? AND created_at < ?
        GROUP BY dateKey
      `, [firstDayUtc, tomorrowUtc]),
      select(`
        SELECT product_name AS name, SUM(quantity) AS units
        FROM order_items
        GROUP BY product_name
        ORDER BY units DESC, product_name
        LIMIT 4
      `),
      select(`
        SELECT (
          SELECT o.customer_name
          FROM orders o
          WHERE o.phone = customer.phone
          ORDER BY o.created_at DESC, o.id
          LIMIT 1
        ) AS name, customer.orderCount
        FROM (
          SELECT phone, COUNT(*) AS orderCount
          FROM orders
          GROUP BY phone
          ORDER BY orderCount DESC, MAX(created_at) DESC, phone
          LIMIT 3
        ) customer
        ORDER BY customer.orderCount DESC, name, customer.phone
      `),
      select<RecentOrderRow>(`
        SELECT id, customer_name AS customerName, created_at AS orderDate,
          status, total_amount AS totalAmount
        FROM orders
        ORDER BY created_at DESC, id
        LIMIT 5
      `),
    ]);

    const dailyByDate = new Map(dailyRows.map(day => [day.dateKey, day]));
    const activity = Array.from({ length: activityDays }, (_, index) => {
      const date = new Date(firstDay + index * dayMs).toISOString().slice(0, 10);
      const day = dailyByDate.get(date);

      return {
        date,
        orders: Number(day?.orders ?? 0),
        value: Number(day?.value ?? 0),
      };
    });

    const data: AdminDashboard = {
      ...summary,
      orderValue: Number(summary.orderValue),
      activity,
      bestSellers: sellerRows.map(row => ({ name: row.name, units: Number(row.units) })),
      topCustomers: customerRows.map(row => ({ name: row.name, orders: Number(row.orderCount) })),
      recentOrders: recentRows.map(row => ({
        id: '#RDM-' + row.id.toUpperCase(),
        customerName: row.customerName,
        orderDate: row.orderDate.toISOString(),
        status: row.status,
        totalAmount: Number(row.totalAmount),
      })),
    };

    return res.json(data);
  } catch (error) {
    next(error);
  }
}

dashboard.get('/', GET);

export default dashboard;
