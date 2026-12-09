import type { SpiceProduct } from '../../types';
import { useApp } from '../../context/AppContext';
import { packsInStock } from '../../stock';

export function RelatedProducts({ product }: { product: SpiceProduct }) {
  const { products, addToCart, navigateToCategory, navigateToProduct } = useApp();
  const related = products.filter(item => item.id !== product.id && item.productType === product.productType)
    .sort((first, second) => Number(second.categoryId === product.categoryId) - Number(first.categoryId === product.categoryId)).slice(0, 3);
  if (!related.length) return null;

  return (
    <section className="mt-16">
      <div className="mb-6 flex items-end justify-between gap-2">
        <h3 className="font-headline text-xl font-bold text-primary sm:text-2xl">Related Products</h3>
        <button onClick={() => navigateToCategory(product.category)} className="text-xs font-bold text-primary hover:underline">View category →</button>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {related.map(item => {
          const pack = item.packSizes.find(option => option.size === item.defaultPackSize) ?? item.packSizes[0];
          const inStock = packsInStock(item.stockKg, pack) > 0;
          return (
            <div key={item.id} className="flex items-center gap-4 rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-4 custom-shadow">
              <img src={item.image} alt="" className="size-16 shrink-0 rounded-lg object-cover" />
              <div className="min-w-0 flex-1">
                <button onClick={() => navigateToProduct(item.id)} className="block truncate text-sm font-bold hover:text-primary">{item.name}</button>
                <p className="mt-0.5 text-xs font-bold text-primary">₹{pack.price} <span className="font-normal text-outline">/ {pack.size}</span></p>
                <button disabled={!inStock} className="mt-2 rounded-md bg-primary px-3 py-1 text-xs font-bold text-white disabled:opacity-50"
                  onClick={() => addToCart(item, pack.size)}>{inStock ? '+ Add to Cart' : 'Out of stock'}</button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
