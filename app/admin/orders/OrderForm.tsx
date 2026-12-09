import { orderStatuses, type CustomerOrder, type Shopkeeper } from '../../types';
import { Editor, Field, formGrid, input, read } from '../shared/forms';
import { money } from '../shared/ui';

export function OrderForm({ order, shopkeepers, busy, onCancel, onSave }: {
  order: CustomerOrder; shopkeepers: Shopkeeper[]; busy: boolean; onCancel: () => void; onSave: (value: unknown) => Promise<void>;
}) {
  return (
    <Editor title={order.id} busy={busy} onCancel={onCancel} submit={data => {
      void onSave({ ...Object.fromEntries(data), shopkeeperId: read(data, 'shopkeeperId') ? Number(data.get('shopkeeperId')) : null });
    }}>
      <div className={`${formGrid} text-sm`}>
        <div>
          <p className="font-bold">{order.customerName}</p>
          {order.shopName && <p>{order.shopName}</p>}
          <p>{[order.phone, order.alternatePhone].filter(Boolean).join(' / ')}</p>
          <p>{[order.address, order.landmark, order.city, order.state, order.pincode].filter(Boolean).join(', ')}</p>
        </div>
        <div>
          <p className="font-bold">{new Date(order.orderDate).toLocaleString('en-IN')}</p>
          <p>{order.paymentMethod}</p>
          <p>{order.channel}</p>
        </div>
      </div>
      <ul className="divide-y divide-outline-variant/30 rounded-lg border border-outline-variant/35">
        {order.items.map((item, index) => (
          <li key={index} className="flex justify-between gap-3 p-3 text-sm">
            <div className="min-w-0">
              <p>{item.quantity} × {item.productName} ({item.packSize})</p>
              {item.productId && <p className="break-all font-mono text-xs text-on-surface-variant">Product ID {item.productId}</p>}
            </div>
            <span className="shrink-0">{money(item.price)}</span>
          </li>
        ))}
        <li className="flex justify-between gap-3 p-3 text-sm font-bold"><span>Order total</span><span>{money(order.totalAmount)}</span></li>
      </ul>
      <div className={formGrid}>
        <Field label="Order status"><select className={input} name="status" defaultValue={order.status}>{orderStatuses.map(status => <option key={status}>{status}</option>)}</select></Field>
        <Field label="Tracking number"><input className={input} name="trackingNumber" maxLength={100} defaultValue={order.trackingNumber} /></Field>
        <Field label="Assigned shopkeeper">
          <select className={input} name="shopkeeperId" defaultValue={order.shopkeeperId ?? ''}>
            <option value="">Unassigned</option>
            {shopkeepers.map(shop => <option key={shop.id} value={shop.id}>{shop.shopName} · {shop.ownerName}</option>)}
          </select>
        </Field>
      </div>
    </Editor>
  );
}
