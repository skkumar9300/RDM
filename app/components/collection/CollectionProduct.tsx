import { useApp } from '../../context/AppContext';
import type { SpiceProduct } from '../../types';
import { packsInStock } from '../../stock';

export function CollectionProduct({ product, packSelection, selectPack }: { product: SpiceProduct; packSelection?: string; selectPack: (size: string) => void }) {
  const { addToCart, navigateToProduct, toggleWishlist, isWishlisted } = useApp();
  const currentPackSize = product.packSizes.find(pack => pack.size === packSelection)?.size ?? product.defaultPackSize;
  const sizeOption = product.packSizes.find(s => s.size === currentPackSize) || product.packSizes[0];
  const price = sizeOption.price;
  const inStock = packsInStock(product.stockKg, sizeOption) > 0;
  const originalPrice = sizeOption.originalPrice ?? price;
  const wishlisted = isWishlisted(product.id);

  return (
    <article
      key={product.id}
      className="bg-surface-container-lowest rounded-2xl filigree-gold-frame overflow-hidden flex flex-col justify-between transition-all duration-300 group"
    >
      <div className="relative">
        {/* Image Container */}
        <div
          onClick={() => navigateToProduct(product.id)}
          className="h-64 overflow-hidden bg-surface-container-low relative cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.altText}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.badges.map(badge => <span key={badge} className="px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary text-[10px] tracking-wider uppercase font-bold shadow-xs">
              {badge}
            </span>)}
          </div>

          {/* Quick Actions (Wishlist & View Detail) */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
              }}
              className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors shadow-xs"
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
              className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm text-on-surface-variant hover:text-primary flex items-center justify-center transition-colors shadow-xs"
              title="Quick View"
            >
              <span className="material-symbols-outlined text-[18px]">visibility</span>
            </button>
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-secondary">{product.origin || product.category}</p>
          {/* Product Name */}
          <h3
            onClick={() => navigateToProduct(product.id)}
            className="font-headline text-lg font-bold text-primary group-hover:text-primary-dark transition-colors line-clamp-2 cursor-pointer"
          >
            {product.name}
          </h3>
          <p className="text-xs text-on-surface-variant mt-1.5 line-clamp-2">
            {product.description}
          </p>

          {/* Pack Size Toggle */}
          <div className="mt-4 pt-3 border-t border-outline-variant/30">
            <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1.5">
              Select Quantity
            </span>
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {product.packSizes.map((s) => (
                <button
                  key={s.size}
                  onClick={() => selectPack(s.size)}
                  className={`px-2.5 py-1 rounded-md transition-colors font-bold ${
                    currentPackSize === s.size
                      ? 'border border-primary bg-primary text-on-primary'
                      : 'border border-outline-variant/60 bg-surface-container-low text-on-surface hover:border-primary'
                  }`}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Price & CTA */}
        <div className="mt-5 pt-3 border-t border-outline-variant/30 flex items-center justify-between">
          <div>
            {originalPrice > price && <span className="text-xs text-outline line-through">₹{originalPrice}</span>}
            <div className="text-base font-bold text-primary font-title">₹{price}</div>
            {product.unitType === "weight" && sizeOption.stockPerPack ? <span className="text-[10px] text-secondary font-medium">
              ₹{(price / (sizeOption.stockPerPack * 10)).toFixed(2)} / 100g
            </span> : null}
          </div>
          <button
            onClick={() => addToCart(product, currentPackSize, 1)}
            disabled={!inStock}
            className="px-4 py-2 rounded-full bg-primary-container text-on-primary hover:bg-primary transition-all duration-200 active:scale-95 shadow-xs text-xs font-bold flex items-center gap-1.5 disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
            {inStock ? 'Add to Cart' : 'Out of stock'}
          </button>
        </div>
      </div>
    </article>
  );
}
