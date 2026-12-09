import React, { useState } from 'react';
import { SpiceProduct } from '../types';
import { useApp } from '../context/AppContext';
import { QuantityStepper } from '../ui/QuantityStepper';
import { packsInStock } from '../stock';

interface ProductCardProps {
  product: SpiceProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, navigateToProduct, toggleWishlist, isWishlisted } = useApp();

  const [packChoice, setSelectedPackSize] = useState(product.defaultPackSize);
  const selectedPackSize = product.packSizes.some(pack => pack.size === packChoice) ? packChoice : product.defaultPackSize;
  const [packQuantity, setPackQuantity] = useState<number>(1);

  const selectedSizeObj =
    product.packSizes.find((s) => s.size === selectedPackSize) || product.packSizes[0];
  const unitPrice = selectedSizeObj.price;
  const available = packsInStock(product.stockKg, selectedSizeObj);
  const originalUnitPrice = selectedSizeObj?.originalPrice ?? unitPrice;
  const totalPrice = unitPrice * packQuantity;
  const wishlisted = isWishlisted(product.id);

  // Calculate user-friendly total summary label (e.g. "2kg total (4 × 500g)")
  const totalSummaryLabel = (() => {
    const match = selectedPackSize.match(/^(\d+)(g|kg)$/i);
    if (match) {
      const val = parseInt(match[1]);
      const isKg = match[2].toLowerCase() === 'kg';
      const totalGrams = isKg ? val * 1000 * packQuantity : val * packQuantity;
      if (totalGrams >= 1000) {
        const kg = (totalGrams / 1000).toFixed(totalGrams % 1000 === 0 ? 0 : 1);
        return `${kg}kg total (${packQuantity} × ${selectedPackSize})`;
      }
      return `${totalGrams}g total (${packQuantity} × ${selectedPackSize})`;
    }
    return `${packQuantity} × ${selectedPackSize}`;
  })();

  return (
    <article className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 hover:border-primary/40 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      <div>
        {/* Top Image Container */}
        <div className="relative h-56 sm:h-64 overflow-hidden bg-surface-container-low cursor-pointer">
          <img
            src={product.image}
            alt={product.altText || product.name}
            onClick={() => navigateToProduct(product.id)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase shadow-xs ${
                product.productType === 'grocery' ? 'bg-secondary text-white' : 'bg-primary text-white'
              }`}
            >
              {product.productType === 'grocery' ? '🛒 Grocery' : '🌶️ Pure Masala'}
            </span>
            {product.badges?.[0] && (
              <span className="px-2 py-0.5 rounded-full bg-white/95 text-on-surface text-[10px] font-bold shadow-xs border border-outline-variant/40">
                {product.badges[0]}
              </span>
            )}
          </div>

          {/* Action Icons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              className="w-8 h-8 rounded-full bg-white/95 text-on-surface-variant hover:text-primary flex items-center justify-center transition-all shadow-xs"
              title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            >
              <span
                className="material-symbols-outlined text-[18px]"
                style={wishlisted ? { fontVariationSettings: "'FILL' 1", color: '#801313' } : {}}
              >
                favorite
              </span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigateToProduct(product.id);
              }}
              className="w-8 h-8 rounded-full bg-white/95 text-on-surface-variant hover:text-primary flex items-center justify-center transition-all shadow-xs"
              title="View Product"
            >
              <span className="material-symbols-outlined text-[18px]">visibility</span>
            </button>
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4 sm:p-5 space-y-3">
          {/* Product origin */}
          <div className="flex items-center justify-between text-xs text-on-surface-variant">
            <span className="font-bold uppercase tracking-wider text-secondary truncate max-w-[150px]">
              {product.origin || product.category}
            </span>
          </div>

          {/* Title & Description */}
          <h3
            onClick={() => navigateToProduct(product.id)}
            className="font-headline text-base sm:text-lg font-bold text-on-surface group-hover:text-primary transition-colors line-clamp-2 cursor-pointer leading-tight min-h-[44px]"
          >
            {product.name}
          </h3>
          <p className="text-xs text-on-surface-variant line-clamp-2 min-h-[32px]">
            {product.subtitle || product.description}
          </p>

          {/* Available Pack Sizes */}
          <div className="pt-2 border-t border-outline-variant/30">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-bold text-on-surface uppercase tracking-wider">
                Select Pack:
              </span>
              <span className="text-[11px] font-semibold text-secondary">{selectedPackSize}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {product.packSizes.map((pack) => (
                <button
                  key={pack.size}
                  onClick={() => setSelectedPackSize(pack.size)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                    selectedPackSize === pack.size
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-surface-container text-on-surface hover:bg-surface-container-high border border-outline-variant/50'
                  }`}
                >
                  {pack.size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Controls & Bulk Multiplier */}
          <div className="pt-2 border-t border-outline-variant/20 bg-surface-container-low/40 -mx-4 -mb-2 px-4 py-2.5 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold text-on-surface-variant flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px] text-primary">inventory_2</span>
                Quantity:
              </span>
              <div className="flex items-center gap-1 text-[10px]">
                <span className="text-outline hidden sm:inline">Bulk:</span>
                {[1, 2, 4, 10].map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setPackQuantity(preset)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all ${
                      packQuantity === preset
                        ? 'bg-secondary text-white'
                        : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant'
                    }`}
                  >
                    {preset}x
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <QuantityStepper
                quantity={packQuantity}
                onIncrease={() => setPackQuantity((q) => q + 1)}
                onDecrease={() => setPackQuantity((q) => Math.max(1, q - 1))}
                size="sm"
              />
              <div className="text-right flex-1 min-w-0">
                <p className="text-[11px] font-bold text-primary truncate" title={totalSummaryLabel}>
                  {totalSummaryLabel}
                </p>
                <p className="text-[10px] text-outline">₹{unitPrice} per unit</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Price & Add To Cart */}
      <div className="p-4 sm:p-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between bg-surface-container-lowest">
        <div>
          {originalUnitPrice > unitPrice && (
            <span className="text-[11px] text-outline line-through block">
              ₹{originalUnitPrice * packQuantity}
            </span>
          )}
          <div className="text-lg font-bold text-primary font-headline">₹{totalPrice}</div>
        </div>

        <button
          onClick={() => addToCart(product, selectedPackSize, packQuantity)}
          disabled={available === 0}
          className="px-4 py-2 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-xs flex items-center gap-1.5 shadow-xs hover:shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
          <span>{available ? 'Add to Cart' : 'Out of stock'}</span>
        </button>
      </div>
    </article>
  );
};
