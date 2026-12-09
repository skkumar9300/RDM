import { useApp } from '../../context/AppContext';
import { packsInStock } from '../../stock';

export function CartAddons() {
  const { products, cart, addToCart } = useApp();
  const selectedIds = new Set(cart.map(item => item.productId));
  const suggestions = products.filter(product => !selectedIds.has(product.id)).flatMap(product => {
    const pack = product.packSizes.find(option => option.size === product.defaultPackSize && packsInStock(product.stockKg, option) > 0)
      ?? product.packSizes.find(option => packsInStock(product.stockKg, option) > 0);
    return pack ? [{ product, pack }] : [];
  }).slice(0, 2);

  if (!suggestions.length) return null;

  return (
    <section className="rounded-xl border border-outline-variant/40 bg-surface-container-lowest p-5 shadow-xs">
      <h3 className="mb-3 font-headline text-base font-bold">Add to your cart</h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {suggestions.map(({ product, pack }) => (
          <li key={product.id} className="flex min-w-0 items-center gap-3 rounded-lg border border-outline-variant/30 p-3">
            <img src={product.image} alt="" className="size-11 shrink-0 rounded-lg object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold">{product.name}</p>
              <p className="text-xs text-on-surface-variant">{pack.size} · ₹{pack.price}</p>
            </div>
            <button type="button" onClick={() => addToCart(product, pack.size)}
              className="shrink-0 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary hover:bg-primary hover:text-on-primary">
              Add
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
