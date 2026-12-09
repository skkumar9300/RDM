import { api } from '../../api/client';
import type { CatalogCategory } from '../../types';
import { AdminTable } from '../shared/AdminTable';
import { AddRecord, DeleteRecord, PageStatus, PageTitle, RecordActions } from '../shared/ui';
import type { PageProps } from '../shared/useAdminData';
import { useRecords } from '../shared/useRecords';
import { CategoryForm } from './CategoryForm';

const loadCategories = () => api<{ categories: CatalogCategory[] }>('/admin/catalog-overview');

export function CategoryPage({ onSessionExpired }: PageProps) {
  const page = useRecords('categories', loadCategories, onSessionExpired);
  const { data, editor, deleting, busy } = page;

  return <>
    <PageTitle title="Categories">
      {data && editor === null && <AddRecord disabled={busy} onClick={() => page.openEditor('new')}>Add category</AddRecord>}
    </PageTitle>
    <PageStatus loading={!data} error={page.error} retry={page.refresh} />
    {deleting && <DeleteRecord name={deleting.name} busy={busy} cancel={page.cancelDelete} confirm={page.remove} />}
    {data && (editor !== null ? (
      <CategoryForm key={editor} record={data.categories.find(category => category.id === editor)}
        busy={busy} onCancel={page.closeEditor} onSave={page.save} />
    ) : (
      <AdminTable headers={['Category', 'Store section', 'Products', 'Actions']} empty="No categories yet. Add one to start your catalog."
        rows={data.categories.map(category => ({
          id: category.id,
          cells: [
            <div className="flex items-center gap-3">
              {category.image && <img className="size-11 shrink-0 rounded-lg object-cover" src={category.image} alt="" loading="lazy" />}
              <span className="font-bold">{category.name}</span>
            </div>,
            category.productType === 'masala' ? 'Masala' : 'Grocery',
            category.productCount,
            <RecordActions disabled={busy} edit={() => page.openEditor(category.id)} remove={() => page.confirmDelete(category.id, category.name)} />,
          ],
        }))} />
    ))}
  </>;
}
