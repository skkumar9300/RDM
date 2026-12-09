import React from 'react';
import { CartItem } from '../../types';
import { useApp } from '../../context/AppContext';
import { QuantityStepper } from '../../ui/QuantityStepper';

interface CartItemRowProps {
  item: CartItem;
  isGrocery: boolean;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item, isGrocery }) => {
  const { updateCartQuantity, removeFromCart, toggleWishlist, isWishlisted } = useApp();
  const wishlisted = isWishlisted(item.productId);

  return (
    <article className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between hover:bg-surface-container-low/30 transition-colors">
      {/* Product Image & Details */}
      <div className="flex gap-3.5 items-center flex-1 min-w-0">
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden shrink-0 border border-outline-variant/40 bg-surface-container">
          <img
            src={item.product.image}
            alt={item.product.altText || item.product.name}
            className="w-full h-full object-cover"
          />
          <span
            className={`absolute bottom-1 left-1 px-1.5 py-0.5 rounded text-[8px] font-bold text-white ${
              isGrocery ? 'bg-secondary' : 'bg-primary'
            }`}
          >
            {isGrocery ? 'Grocery' : 'Masala'}
          </span>
        </div>

        <div className="space-y-1 min-w-0">
          <span
            className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase ${
              isGrocery
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-primary-container text-white'
            }`}
          >
            {item.product.category || item.product.origin}
          </span>
          <h4 className="font-headline text-sm sm:text-base font-bold text-on-surface leading-tight truncate">
            {item.product.name}
          </h4>
          <div className="flex items-center gap-2 text-xs text-on-surface-variant">
            <span className="font-bold text-primary bg-primary/10 px-2 py-0.5 rounded">
              {item.selectedPackSize}
            </span>
            <span>•</span>
            <span className="text-outline">₹{item.pricePerUnit} / unit</span>
          </div>

          {/* Mobile subtotal readout */}
          <div className="sm:hidden text-sm font-bold text-primary pt-1">
            ₹{item.pricePerUnit * item.quantity}{' '}
            {item.quantity > 1 && (
              <span className="text-xs text-outline font-normal">
                ({item.quantity} × ₹{item.pricePerUnit})
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Quantity Stepper & Price Subtotal */}
      <div className="flex items-center justify-between w-full sm:w-auto sm:gap-5 pt-2 sm:pt-0 border-t sm:border-0 border-outline-variant/20">
        <QuantityStepper
          quantity={item.quantity}
          onIncrease={() => updateCartQuantity(item.productId, item.selectedPackSize, 1)}
          onDecrease={() => updateCartQuantity(item.productId, item.selectedPackSize, -1)}
        />

        <div className="text-right hidden sm:block min-w-[80px]">
          <p className="text-xs text-outline">Subtotal</p>
          <p className="text-base font-bold text-primary font-headline">
            ₹{item.pricePerUnit * item.quantity}
          </p>
        </div>

        {/* Wishlist & Delete buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => toggleWishlist(item.productId)}
            className="p-1.5 text-outline hover:text-secondary hover:bg-secondary-container/20 rounded-full transition-all"
            title={wishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={wishlisted ? { fontVariationSettings: "'FILL' 1", color: '#801313' } : {}}
            >
              favorite
            </span>
          </button>
          <button
            onClick={() => removeFromCart(item.productId, item.selectedPackSize)}
            className="p-1.5 text-outline hover:text-error hover:bg-error-container/30 rounded-full transition-all"
            title="Remove item"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>
    </article>
  );
};
