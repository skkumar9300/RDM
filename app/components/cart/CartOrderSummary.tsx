import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

interface CartOrderSummaryProps {
  masalaSubtotal: number;
  grocerySubtotal: number;
  masalaCount: number;
  groceryCount: number;
}

export const CartOrderSummary: React.FC<CartOrderSummaryProps> = ({
  masalaSubtotal,
  grocerySubtotal,
  masalaCount,
  groceryCount,
}) => {
  const {
    cart,
    cartSubtotal,
    appliedCouponDiscount,
    deliveryFee,
    totalPayable,
    couponCode,
    applyCoupon,
    removeCoupon,
    setActiveView,
  } = useApp();

  const [inputCoupon, setInputCoupon] = useState<string>(couponCode || 'SHUDDHA10');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCoupon.trim()) {
      applyCoupon(inputCoupon);
    }
  };

  return (
    <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
      <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-6 shadow-xs space-y-5">
        <h2 className="text-base sm:text-lg font-headline font-bold text-on-surface pb-3 border-b border-outline-variant/30 flex items-center justify-between">
          <span>Order Summary</span>
          <span className="text-xs text-primary bg-primary/10 px-2.5 py-0.5 rounded-full font-bold">
            {cart.length} {cart.length === 1 ? 'Item' : 'Items'}
          </span>
        </h2>

        {/* Category-wise Breakdown */}
        <div className="space-y-2 py-1 text-xs">
          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
              Masala Products ({masalaCount}):
            </span>
            <span className="font-bold text-on-surface">₹{masalaSubtotal}</span>
          </div>

          <div className="flex justify-between items-center text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-secondary inline-block"></span>
              Grocery Products ({groceryCount}):
            </span>
            <span className="font-bold text-on-surface">₹{grocerySubtotal}</span>
          </div>
        </div>

        {/* Coupon Code Input */}
        <div className="pt-2 border-t border-outline-variant/20">
          <label className="block text-[11px] font-bold uppercase tracking-wider text-outline mb-1.5">
            Discount Coupon
          </label>
          <form onSubmit={handleApplyCoupon} className="relative flex items-center">
            <input
              type="text"
              value={inputCoupon}
              onChange={(e) => setInputCoupon(e.target.value)}
              placeholder="e.g. SHUDDHA10"
              className="w-full text-xs font-bold rounded-lg border border-outline-variant/50 px-3 py-2 pr-20 focus:border-primary focus:ring-1 focus:ring-primary uppercase tracking-wider text-on-surface"
            />
            {couponCode ? (
              <button
                type="button"
                onClick={removeCoupon}
                className="absolute right-1 px-2.5 py-1 rounded bg-primary text-white text-xs font-bold hover:bg-primary-dark transition-all"
              >
                Remove
              </button>
            ) : (
              <button
                type="submit"
                className="absolute right-1 px-3 py-1 rounded bg-secondary text-white text-xs font-bold hover:bg-secondary-dark transition-all"
              >
                Apply
              </button>
            )}
          </form>
          {couponCode && (
            <p className="text-[11px] text-secondary font-bold mt-1">
              ✓ Code &apos;{couponCode}&apos; applied (-₹{appliedCouponDiscount})
            </p>
          )}
        </div>

        {/* Pricing Math */}
        <div className="space-y-2 pt-3 border-t border-outline-variant/30 text-xs sm:text-sm">
          <div className="flex justify-between text-on-surface-variant">
            <span>Combined Cart Subtotal:</span>
            <span className="font-bold text-on-surface">₹{cartSubtotal}</span>
          </div>

          {appliedCouponDiscount > 0 && (
            <div className="flex justify-between text-secondary font-semibold">
              <span>Coupon Savings:</span>
              <span>-₹{appliedCouponDiscount}</span>
            </div>
          )}

          <div className="flex justify-between text-on-surface-variant">
            <span>Express Shipping:</span>
            <span className="font-bold">
              {deliveryFee === 0 ? (
                <span className="text-secondary font-bold uppercase">FREE</span>
              ) : (
                `₹${deliveryFee}`
              )}
            </span>
          </div>

          <div className="flex justify-between text-base sm:text-lg font-bold text-primary pt-3 border-t border-outline-variant/30 font-headline">
            <span>Total Payable:</span>
            <span>₹{totalPayable}</span>
          </div>
        </div>

        {/* Checkout CTA */}
        <button
          onClick={() => setActiveView('checkout')}
          className="w-full py-3.5 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm shadow-md hover:shadow-lg transition-all active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Proceed to Checkout</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>

        <p className="text-[11px] text-outline flex items-center justify-center gap-1">
          <span className="material-symbols-outlined text-[14px] text-secondary">verified_user</span>
          100% Safe &amp; Secure Checkout
        </p>
      </div>
    </aside>
  );
};
