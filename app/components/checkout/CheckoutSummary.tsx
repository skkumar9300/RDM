import { useApp } from '../../context/AppContext';

export function CheckoutSummary() {
  const { cart, cartSubtotal, appliedCouponDiscount, deliveryFee, totalPayable, couponCode } = useApp();

  return (
    <aside className="rounded-xl bg-surface-container-lowest p-5 sm:p-6 lg:col-span-5 gold-filigree-card">
      <h2 className="border-b border-outline-variant/30 pb-3 font-headline text-xl font-bold text-primary">Order summary</h2>
      <ul className="max-h-72 divide-y divide-outline-variant/20 overflow-y-auto">
        {cart.map(item => (
          <li key={item.productId + ':' + item.selectedPackSize} className="flex items-center gap-3 py-3">
            <img src={item.product.image} alt="" className="size-12 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold">{item.product.name}</p>
              <p className="text-xs text-on-surface-variant">{item.quantity} × {item.selectedPackSize}</p>
            </div>
            <span className="shrink-0 text-sm font-bold text-primary">₹{(item.pricePerUnit * item.quantity).toLocaleString('en-IN')}</span>
          </li>
        ))}
      </ul>

      <dl className="space-y-2 border-t border-outline-variant/30 pt-4 text-sm">
        <div className="flex justify-between gap-2"><dt>Subtotal</dt><dd>₹{cartSubtotal.toLocaleString('en-IN')}</dd></div>
        {appliedCouponDiscount > 0 && (
          <div className="flex justify-between gap-2 text-secondary">
            <dt>Coupon {couponCode}</dt><dd>−₹{appliedCouponDiscount.toLocaleString('en-IN')}</dd>
          </div>
        )}
        <div className="flex justify-between gap-2"><dt>Delivery</dt><dd>{deliveryFee ? '₹' + deliveryFee : 'Free'}</dd></div>
        <div className="flex justify-between gap-2 border-t border-outline-variant/30 pt-3 font-bold text-primary">
          <dt>Total</dt><dd>₹{totalPayable.toLocaleString('en-IN')}</dd>
        </div>
      </dl>
    </aside>
  );
}
