import type { SpiceProduct } from '../../types';
import { AdminTable } from '../shared/AdminTable';
import { money } from '../shared/ui';
import { stockUnit } from './ProductPackFields';

export function ProductTable({ products, hasCategories, actions }: {
  products: SpiceProduct[];
  hasCategories: boolean;
  actions: (product: SpiceProduct) => React.ReactNode;
}) {
  return <AdminTable headers={['Product', 'Category', 'Available stock', 'Pack prices', 'Actions']}
    empty={hasCategories ? 'No products yet. Add a product to publish it to the store.' : 'Create a category before adding products.'}
    rows={products.map(product => ({
      id: product.id,
      cells: [
        <div className="flex min-w-44 items-center gap-3">
          <img className="size-10 rounded-lg object-cover" src={product.image} alt="" />
          <div>
            <p className="font-bold">{product.name}</p>
            <p className="text-xs text-on-surface-variant">{product.sku}{product.featured ? ' · Featured' : ''}</p>
          </div>
        </div>,
        product.category,
        `${product.stockKg} ${stockUnit(product.unitType)}`,
        product.packSizes.map(pack => <p key={pack.size} className="whitespace-nowrap">{pack.size} · {money(pack.price)}</p>),
        actions(product),
      ],
    }))} />;
}
