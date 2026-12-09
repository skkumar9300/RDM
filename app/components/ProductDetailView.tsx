import { useApp } from '../context/AppContext';
import type { SpiceProduct } from '../types';
import { ProductGallery } from './product-detail/ProductGallery';
import { ProductPurchase } from './product-detail/ProductPurchase';
import { ProductInformation } from './product-detail/ProductInformation';
import { RelatedProducts } from './product-detail/RelatedProducts';

export function ProductDetailView() {
  const { selectedProductId, getProductById, navigateToCategory } = useApp();
  const product = getProductById(selectedProductId);
  if (!product) return (
    <div className="mx-auto max-w-7xl px-4 py-16 text-center">
      <p>This product is currently unavailable.</p>
      <button className="mt-4 font-bold text-primary hover:underline" onClick={() => navigateToCategory("All Spices")}>Back to the catalog</button>
    </div>
  );
  return <ProductDetails key={product.id} product={product} />;
}

function ProductDetails({ product }: { product: SpiceProduct }) {
  const { setActiveView } = useApp();
  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <nav className="flex items-center gap-2 text-xs text-on-surface-variant font-medium flex-wrap">
          <button onClick={() => setActiveView('home')} className="hover:text-primary">
            Home
          </button>
          <span className="material-symbols-outlined text-xs opacity-50">chevron_right</span>
          <button
            onClick={() => setActiveView('collection')}
            className="hover:text-primary"
          >
            {product.category}
          </button>
          <span className="material-symbols-outlined text-xs opacity-50">chevron_right</span>
          <span className="text-primary font-bold truncate max-w-xs">{product.name}</span>
        </nav>
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <ProductGallery product={product} />
          <ProductPurchase product={product} />
        </div>
        <ProductInformation product={product} />
        <RelatedProducts product={product} />
      </main>
    </div>
  );
}
