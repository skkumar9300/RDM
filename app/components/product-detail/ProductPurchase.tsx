import type { SpiceProduct } from '../../types';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { packsInStock } from '../../stock';
import { DeliveryCheck } from './DeliveryCheck';

export function ProductPurchase({ product }: { product: SpiceProduct }) {
  const { addToCart, setActiveView, whatsappNumber } = useApp();
  const [packChoice, setSelectedPackSize] = useState(product.defaultPackSize);
  const selectedPackSize = product.packSizes.some(pack => pack.size === packChoice) ? packChoice : product.defaultPackSize;
  const [quantity, setQuantity] = useState<number>(1);

  const currentSizeOption = product.packSizes.find(s => s.size === selectedPackSize) || product.packSizes[0];
  const price = currentSizeOption.price;
  const originalPrice = currentSizeOption.originalPrice ?? price;
  const available = Math.min(99, packsInStock(product.stockKg, currentSizeOption));
  const canOrder = quantity <= available;
  const savingsPercent = Math.round(((originalPrice - price) / originalPrice) * 100);

  return (
    <div className="lg:col-span-6 space-y-6">
      
      {/* Header & Origin Tag */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            {product.category}{product.origin && ` · ${product.origin}`}
          </span>
          <span className="text-xs text-outline font-medium">SKU: {product.sku}</span>
        </div>
        <h1 className="font-headline text-2xl sm:text-4xl font-bold text-primary tracking-tight leading-tight">
          {product.name}
        </h1>
        <p className="text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
          {product.description}
        </p>
      </div>

      {/* Price Display */}
      <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/40 flex items-center justify-between shadow-xs">
        <div>
          <div className="flex items-baseline gap-3">
            <span className="font-headline text-3xl font-bold text-primary">₹{price}</span>
            {savingsPercent > 0 && <>
              <span className="text-sm text-outline line-through">₹{originalPrice}</span>
              <span className="bg-secondary/10 text-secondary text-xs font-bold px-2 py-0.5 rounded">Save {savingsPercent}%</span>
            </>}
          </div>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Inclusive of all taxes {product.unitType === "weight" && currentSizeOption.stockPerPack ? <>· ₹{(price / (currentSizeOption.stockPerPack * 10)).toFixed(2)} per 100g</> : null}
          </p>
        </div>
        <div className="text-right">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-secondary bg-surface-container-low px-2.5 py-1 rounded-full border border-secondary/30">
            <span className="w-2 h-2 rounded-full bg-secondary"></span> {available ? 'In stock' : 'Out of stock'}
          </span>
        </div>
      </div>

      {/* Pack Size Switcher */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="font-bold text-on-surface uppercase tracking-wider">Select Pack Size</span>
          <span className="text-primary font-bold">{selectedPackSize} Selected</span>
        </div>
        <div className="grid grid-cols-4 gap-2.5">
          {product.packSizes.map((s) => (
            <button
              key={s.size}
              onClick={() => setSelectedPackSize(s.size)}
              className={`p-2.5 rounded-xl border text-center transition-all relative ${
                selectedPackSize === s.size
                  ? 'border-2 border-primary bg-primary/5 shadow-xs'
                  : 'border-outline-variant/50 hover:border-primary bg-surface-container-lowest'
              }`}
            >
              {s.popular && (
                <span className="absolute -top-2 right-1 bg-primary text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full">
                  POPULAR
                </span>
              )}
              <span className={`block text-xs font-bold ${selectedPackSize === s.size ? 'text-primary' : 'text-on-surface'}`}>
                {s.size}
              </span>
              <span className="block text-[11px] text-outline">₹{s.price}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity & Add to Cart Controls */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-4">
          {/* Quantity Counter */}
          <div className="flex items-center border border-outline-variant rounded-xl bg-surface-container-lowest overflow-hidden h-12">
            <button
              onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              className="px-3.5 py-2 hover:bg-surface-container text-on-surface font-bold text-base transition-colors"
            >
              -
            </button>
            <span className="px-4 py-2 font-bold text-sm text-primary">{quantity}</span>
            <button
              onClick={() => setQuantity(prev => prev + 1)}
              disabled={quantity >= available}
              className="px-3.5 py-2 hover:bg-surface-container text-on-surface font-bold text-base transition-colors disabled:opacity-40"
            >
              +
            </button>
          </div>

          {/* Add to Cart Primary */}
          <button
            disabled={!canOrder}
            onClick={() => addToCart(product, selectedPackSize, quantity)}
            className="flex-1 h-12 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-lg">add_shopping_cart</span>
            <span>{available === 0 ? 'Out of stock' : canOrder ? 'Add to Cart' : 'Reduce quantity'}</span>
          </button>
        </div>

        <button type="button" disabled={!canOrder} onClick={() => {
          if (addToCart(product, selectedPackSize, quantity)) {
            setActiveView('checkout');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }} className="w-full rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white hover:bg-[#20ba59] disabled:opacity-50 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-xl">chat</span>
          {whatsappNumber ? "Continue to WhatsApp Checkout" : "Buy now"}
        </button>
      </div>

      <DeliveryCheck />

    </div>
  );
}
