import { api } from '../../api/client';
import type { Category, SpiceProduct } from '../../types';
import { AddRecord, DeleteRecord, PageStatus, PageTitle, RecordActions } from '../shared/ui';
import type { PageProps } from '../shared/useAdminData';
import { useRecords } from '../shared/useRecords';
import { ProductForm } from './ProductForm';
import { ProductTable } from './ProductTable';

async function loadProducts() {
  const [categories, products] = await Promise.all([
    api<Category[]>('/admin/categories'),
    api<SpiceProduct[]>('/admin/products'),
  ]);
  return { categories, products };
}

export function ProductPage({ onSessionExpired }: PageProps) {
  const page = useRecords('products', loadProducts, onSessionExpired);
  const { data, editor, deleting, busy } = page;

  return <>
    <PageTitle title="Products">
      {data && editor === null && <AddRecord disabled={busy || !data.categories.length} onClick={() => page.openEditor('new')}>Add product</AddRecord>}
    </PageTitle>
    <PageStatus loading={!data} error={page.error} retry={page.refresh} />
    {deleting && <DeleteRecord name={deleting.name} busy={busy} cancel={page.cancelDelete} confirm={page.remove} />}
    {data && (editor !== null ? (
      <ProductForm key={editor} record={data.products.find(product => product.id === editor)}
        categories={data.categories} busy={busy} onCancel={page.closeEditor} onSave={page.save} />
    ) : (
      <ProductTable products={data.products} hasCategories={data.categories.length > 0} actions={product =>
        <RecordActions disabled={busy} edit={() => page.openEditor(product.id)} remove={() => page.confirmDelete(product.id, product.name)} />
      } />
    ))}
  </>;
}
