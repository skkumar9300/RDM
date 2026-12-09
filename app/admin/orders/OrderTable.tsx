import type { CustomerOrder } from '../../types';
import { AdminTable } from '../shared/AdminTable';
import { money, secondary } from '../shared/ui';

export function OrderTable({ orders, open }: { orders: CustomerOrder[]; open: (id: string) => void }) {
  return <AdminTable headers={['Order', 'Customer', 'Status', 'Total', 'Action']} empty="No orders have been placed." rows={orders.map(order => ({
    id: order.id,
    cells: [
      <><p className="whitespace-nowrap font-bold text-primary">#RDM-{order.id.slice(5, 13)}</p><p className="text-xs text-on-surface-variant">{new Date(order.orderDate).toLocaleDateString('en-IN')}</p></>,
      <><p className="whitespace-nowrap font-semibold">{order.customerName}</p><p className="text-xs text-on-surface-variant">{order.phone}</p></>,
      <span className="inline-flex whitespace-nowrap rounded-full bg-secondary-container px-2.5 py-1 text-xs font-bold text-on-secondary-container">{order.status}</span>,
      money(order.totalAmount),
      <button className={secondary} onClick={() => open(order.id)}>Details</button>,
    ],
  }))} />;
}
