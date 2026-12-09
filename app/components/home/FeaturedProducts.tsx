import { useState } from 'react';
import type { SpiceProduct } from '../../types';
import { useApp } from '../../context/AppContext';
import { packsInStock } from '../../stock';

export function FeaturedProducts() {
  const { products, catalogLoading, addToCart, navigateToProduct, setActiveView } = useApp();

  const [selectedPackSizes, setSelectedPackSizes] = useState<Record<string, string>>({});
  const bestSellers = products.filter(product => product.featured).slice(0, 4);

  const handlePackSizeChange = (productId: string, size: string) => {
    setSelectedPackSizes(prev => ({ ...prev, [productId]: size }));
  };

  const handleQuickBuy = (product: SpiceProduct) => {
    const chosenSize = product.packSizes.find(pack => pack.size === selectedPackSizes[product.id])?.size ?? product.defaultPackSize;
    if (!addToCart(product, chosenSize, 1)) return;
    setActiveView('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-16 bg-surface-container-low/60 border-y border-outline-variant/30" id="best-sellers">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-secondary font-bold text-xs uppercase tracking-wider mb-2">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                military_tech
              </span>
              From the Catalog
            </div>
            <h2 className="font-headline text-2xl sm:text-4xl text-primary font-bold tracking-tight">
              Featured Products
            </h2>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {!bestSellers.length && <p className="col-span-full text-center text-sm text-on-surface-variant">{catalogLoading ? "Loading products…" : "No featured products yet."}</p>}
          {bestSellers.map((product) => {
            const currentPackSize = product.packSizes.some(pack => pack.size === selectedPackSizes[product.id]) ? selectedPackSizes[product.id] : product.defaultPackSize;
            const sizeOption = product.packSizes.find(s => s.size === currentPackSize) || product.packSizes[0];
            const price = sizeOption.price;
            const inStock = packsInStock(product.stockKg, sizeOption) > 0;
            const originalPrice = sizeOption.originalPrice ?? price;
            const discountPercent = Math.round(((originalPrice - price) / originalPrice) * 100);

            return (
              <div
                key={product.id}
                className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-4 flex flex-col justify-between spice-card-shadow relative"
              >
                {product.badges.length > 0 && <span className="absolute top-3 left-3 bg-primary-container text-on-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase z-10">
                  {product.badges[1] || product.badges[0]}
                </span>}

                <div
                  onClick={() => navigateToProduct(product.id)}
                  className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-surface-container cursor-pointer group"
                >
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    src={product.image}
                    alt={product.altText}
                  />
                </div>

                <div>
                  <h3
                    onClick={() => navigateToProduct(product.id)}
                    className="font-title text-base font-bold text-primary mb-1 cursor-pointer hover:underline line-clamp-1"
                  >
                    {product.name}
                  </h3>
                  <p className="text-xs text-on-surface-variant mb-3 line-clamp-1">
                    {product.subtitle}
                  </p>

                  {/* Pack Size Selector Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5 mb-4">
                    {product.packSizes.map((s) => (
                      <button
                        key={s.size}
                        onClick={() => handlePackSizeChange(product.id, s.size)}
                        className={`px-2 py-1 text-[11px] font-bold rounded transition-colors ${
                          currentPackSize === s.size
                            ? 'bg-primary-container text-on-primary'
                            : 'bg-surface-container text-on-surface-variant hover:bg-surface-variant'
                        }`}
                      >
                        {s.size}
                      </button>
                    ))}
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="font-title text-lg font-bold text-primary">₹{price}</span>
                    {discountPercent > 0 && <><span className="text-xs text-outline line-through">₹{originalPrice}</span><span className="text-[11px] font-bold text-secondary">Save {discountPercent}%</span></>}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-outline-variant/20">
                  <button
                    onClick={() => handleQuickBuy(product)}
                    disabled={!inStock}
                    className="w-full py-2 px-2 text-center rounded-full border border-primary text-primary text-xs font-bold hover:bg-primary-container hover:text-on-primary transition-colors disabled:opacity-50"
                  >
                    Quick Buy
                  </button>
                  <button
                    onClick={() => addToCart(product, currentPackSize, 1)}
                    disabled={!inStock}
                    className="w-full py-2 px-2 text-center rounded-full bg-primary-container text-on-primary text-xs font-bold hover:bg-primary transition-all active:scale-95 disabled:opacity-50"
                  >
                    {inStock ? 'Add to Cart' : 'Out of stock'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
