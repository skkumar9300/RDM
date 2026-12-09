import React from 'react';
import { useApp } from '../context/AppContext';
import { CartCategorySection } from './cart/CartCategorySection';
import { CartOrderSummary } from './cart/CartOrderSummary';
import { CartAddons } from './cart/CartAddons';
import { CartEmptyState } from './cart/CartEmptyState';

export const CartView: React.FC = () => {
  const { cart, clearCart, cartSubtotal, setActiveView } = useApp();

  // Split cart into Masala and Grocery groups
  const masalaCartItems = cart.filter(
    (item) => item.product.productType === 'masala' || !item.product.productType
  );
  const groceryCartItems = cart.filter(
    (item) => item.product.productType === 'grocery'
  );

  const masalaSubtotal = masalaCartItems.reduce(
    (sum, item) => sum + item.pricePerUnit * item.quantity,
    0
  );
  const grocerySubtotal = groceryCartItems.reduce(
    (sum, item) => sum + item.pricePerUnit * item.quantity,
    0
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Page Header & Stepper */}
      <div className="mb-8 border-b border-outline-variant/30 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-secondary mb-1">
              <span className="material-symbols-outlined text-sm">shopping_cart_checkout</span>
              <span className="text-xs uppercase font-bold tracking-wider text-secondary">
                Organized Spice &amp; Grocery Basket
              </span>
            </div>
            <h1 className="font-headline text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              Your Shopping Cart
            </h1>
            <p className="text-on-surface-variant text-xs sm:text-sm mt-1">
              Review your items organized into <strong className="text-primary">Masala Products</strong> and <strong className="text-secondary">Grocery Products</strong>.
            </p>
          </div>

          {/* Stepper */}
          <div className="flex items-center space-x-2 md:space-x-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-primary font-bold">
              <span className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold ring-4 ring-primary-fixed">
                1
              </span>
              <span>1. Cart</span>
            </div>
            <div className="w-8 md:w-12 h-0.5 bg-outline-variant/60"></div>
            <button
              onClick={() => cart.length > 0 && setActiveView('checkout')}
              className="flex items-center gap-2 text-outline hover:text-primary transition-colors cursor-pointer"
            >
              <span className="w-7 h-7 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-xs font-semibold">
                2
              </span>
              <span>2. Checkout</span>
            </button>
            <div className="w-8 md:w-12 h-0.5 bg-outline-variant/60"></div>
            <div className="flex items-center gap-2 text-outline">
              <span className="w-7 h-7 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center text-xs font-semibold">
                3
              </span>
              <span>3. Confirmation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cart Body */}
      {cart.length === 0 ? (
        <CartEmptyState />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Categorized Sections & Addons */}
          <section className="lg:col-span-8 space-y-6">
            {/* Free Shipping Progress Alert */}
            <div className="rounded-xl p-4 bg-secondary-container/40 border border-secondary/30 flex items-start sm:items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">local_shipping</span>
                </div>
                <div>
                  <p className="text-xs sm:text-sm text-on-secondary-fixed-variant font-bold">
                    {cartSubtotal >= 499
                      ? '🎉 You unlocked FREE Express Shipping across India!'
                      : `Add ₹${499 - cartSubtotal} more for FREE Express Shipping!`}
                  </p>
                  <p className="text-[11px] sm:text-xs text-on-secondary-container mt-0.5">
                    Combine authentic Masalas and daily Grocery snacks in one parcel for zero delivery cost.
                  </p>
                </div>
              </div>
              {cartSubtotal >= 499 && (
                <span className="hidden sm:inline-flex px-3 py-1 bg-secondary text-white rounded-full text-xs font-bold tracking-wider shrink-0">
                  SAVED ₹60
                </span>
              )}
            </div>

            {/* Masala Category Section */}
            <CartCategorySection
              title="Masala Products"
              subtitle="Agmark special grade stone-ground spices & authentic blends"
              type="masala"
              icon="local_fire_department"
              items={masalaCartItems}
              subtotal={masalaSubtotal}
              onExploreMore={() => setActiveView('masala')}
            />

            {/* Grocery Category Section */}
            <CartCategorySection
              title="Grocery Products"
              subtitle="Fresh Namkeen, Chocolates, Toffees, Biscuits & Munchies"
              type="grocery"
              icon="shopping_cart"
              items={groceryCartItems}
              subtotal={grocerySubtotal}
              onExploreMore={() => setActiveView('grocery')}
            />

            {/* Quick Addons */}
            <CartAddons />

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={clearCart}
                className="text-xs text-outline hover:text-error transition-colors flex items-center gap-1 font-semibold cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">delete_sweep</span>
                Empty Entire Cart
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveView('masala')}
                  className="text-xs font-bold text-primary hover:underline cursor-pointer"
                >
                  🌶️ Browse Masalas
                </button>
                <span className="text-outline">|</span>
                <button
                  onClick={() => setActiveView('grocery')}
                  className="text-xs font-bold text-secondary hover:underline cursor-pointer"
                >
                  🛒 Browse Grocery
                </button>
              </div>
            </div>
          </section>

          {/* Right Column: Order Summary */}
          <CartOrderSummary
            masalaSubtotal={masalaSubtotal}
            grocerySubtotal={grocerySubtotal}
            masalaCount={masalaCartItems.length}
            groceryCount={groceryCartItems.length}
          />
        </div>
      )}
    </div>
  );
};
