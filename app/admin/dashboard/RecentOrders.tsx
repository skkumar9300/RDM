import { ArrowRight, ReceiptText } from 'lucide-react';
import type { DashboardOrder } from '../../types';
import { money } from '../shared/ui';

const orderDate = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
const statuses: Record<DashboardOrder['status'], { label: string; color: string }> = {
  'Pending WhatsApp Confirmation': { label: 'Pending', color: 'bg-[#f9eed7] text-[#744e16]' },
  'Packed & Dispatched': { label: 'Dispatched', color: 'bg-[#e6eef8] text-[#36557a]' },
  'In Transit': { label: 'In transit', color: 'bg-[#eeebfa] text-[#564573]' },
  'Delivered': { label: 'Delivered', color: 'bg-[#e7f1e6] text-[#365b3d]' },
};

export function RecentOrders({ orders, open }: { orders: DashboardOrder[]; open: (id?: string) => void }) {
  return (
    <section aria-labelledby="recent-orders-heading" className="min-w-0 rounded-2xl border border-[#e0e6dd] bg-white">
      <div className="flex items-center justify-between gap-2 px-4 py-4 sm:px-5">
        <h2 id="recent-orders-heading" className="text-base font-extrabold tracking-tight">Recent orders</h2>
        <button type="button" onClick={() => open()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#e0e6dd] px-2.5 py-1.5 text-xs font-bold text-[#365b40] hover:bg-[#f0f4ee]">
          All orders <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
      {orders.length === 0 ? (
        <div className="mx-4 mb-4 flex items-center gap-3 rounded-xl bg-[#f6f8f4] p-4 sm:mx-5 sm:mb-5">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#e9efe5] text-[#49644d]"><ReceiptText size={17} aria-hidden="true" /></span>
          <p className="text-sm font-semibold text-[#516054]">No orders have been placed yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f6f8f4] font-semibold text-[#57645a]">
              <tr>
                <th scope="col" className="px-4 py-2.5 sm:pl-5">Order</th>
                <th scope="col" className="px-2 py-2.5">Customer</th>
                <th scope="col" className="px-2 py-2.5">Status</th>
                <th scope="col" className="px-4 py-2.5 text-right sm:pr-5">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf0ea]">
              {orders.map(order => {
                const status = statuses[order.status];

                return (
                  <tr key={order.id} className="hover:bg-[#fbfcfa]">
                    <td className="whitespace-nowrap px-4 py-3 sm:pl-5">
                      <button type="button" onClick={() => open(order.id)} title={order.id}
                        className="font-extrabold text-[#315b3c] underline-offset-4 hover:underline">
                        {order.id.slice(0, 13)}
                      </button>
                      <time dateTime={order.orderDate} className="mt-1 block text-[10px] text-[#616e63]">{orderDate.format(new Date(order.orderDate))}</time>
                    </td>
                    <td className="min-w-20 px-2 py-3 font-semibold">{order.customerName}</td>
                    <td className="px-2 py-3">
                      <span title={order.status} className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 text-[10px] font-bold ${status.color}`}>
                        <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />{status.label}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-extrabold tabular-nums sm:pr-5">{money(order.totalAmount)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
