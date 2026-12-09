import { useApp } from '../../context/AppContext';
import type { CustomerOrder } from '../../types';

export function OrderConfirmation({ order }: { order: CustomerOrder }) {
  const { setActiveView, whatsappLink } = useApp();
  const address = [order.address, order.landmark, order.city, order.state, order.pincode].filter(Boolean).join(', ');
  const message = [
    'Namaste Rajdhara Masale!',
    'Please confirm order ' + order.id + ' for ₹' + order.totalAmount + '.',
    [order.customerName, order.shopName, order.phone].filter(Boolean).join(' · '),
    'Delivery: ' + address,
    ...order.items.map(item => item.quantity + ' × ' + item.productName + ' (' + item.packSize + ')'),
  ].join('\n');
  const confirmationLink = whatsappLink(message);

  return (
    <section className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <div className="rounded-2xl border border-outline-variant/35 bg-surface-container-lowest p-5 sm:p-8">
        <div className="border-b border-outline-variant/35 pb-5">
          <span aria-hidden="true" className="material-symbols-outlined mb-2 text-secondary">task_alt</span>
          <h1 className="font-headline text-2xl font-bold text-primary sm:text-3xl">Order placed</h1>
          <p className="mt-2 text-sm text-on-surface-variant">Thank you, {order.customerName}. Your order has been saved.</p>
          <p className="mt-2 break-all text-sm font-bold text-primary">{order.id}</p>
        </div>

        <ul className="divide-y divide-outline-variant/25">
          {order.items.map((item, index) => (
            <li key={index} className="flex justify-between gap-3 py-3 text-sm">
              <span>{item.quantity} × {item.productName} ({item.packSize})</span>
              <strong className="shrink-0">₹{item.price.toLocaleString('en-IN')}</strong>
            </li>
          ))}
        </ul>

        <div className="flex justify-between gap-3 border-t border-outline-variant/35 py-3 font-bold text-primary">
          <span>Order total</span><span>₹{order.totalAmount.toLocaleString('en-IN')}</span>
        </div>
        <div className="rounded-xl bg-surface-container-low p-4 text-sm">
          <h2 className="font-bold">Deliver to</h2>
          <p className="mt-1">{order.customerName}{order.shopName && ' · ' + order.shopName}</p>
          <p>{address}</p>
          <p>{[order.phone, order.alternatePhone].filter(Boolean).join(' / ')}</p>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          {confirmationLink && (
            <a href={confirmationLink} target="_blank" rel="noopener noreferrer"
              className="rounded-full bg-secondary px-4 py-2.5 text-sm font-bold text-on-secondary">
              Confirm dispatch on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setActiveView('home')}
            className="rounded-full border border-primary px-4 py-2.5 text-sm font-bold text-primary">
            Continue shopping
          </button>
        </div>
      </div>
    </section>
  );
}
