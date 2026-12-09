import { api } from '../../api/client';
import type { Shopkeeper } from '../../types';
import { AdminTable } from '../shared/AdminTable';
import { AddRecord, DeleteRecord, PageStatus, PageTitle, RecordActions } from '../shared/ui';
import type { PageProps } from '../shared/useAdminData';
import { useRecords } from '../shared/useRecords';
import { ShopkeeperForm } from './ShopkeeperForm';

const loadShopkeepers = () => api<Shopkeeper[]>('/admin/shopkeepers');

export function ShopkeeperPage({ onSessionExpired }: PageProps) {
  const page = useRecords('shopkeepers', loadShopkeepers, onSessionExpired);
  const { data, editor, deleting, busy } = page;

  return <>
    <PageTitle title="Shopkeepers">
      {data && editor === null && <AddRecord disabled={busy} onClick={() => page.openEditor('new')}>Add shopkeeper</AddRecord>}
    </PageTitle>
    <PageStatus loading={!data} error={page.error} retry={page.refresh} />
    {deleting && <DeleteRecord name={deleting.name} busy={busy} cancel={page.cancelDelete} confirm={page.remove} />}
    {data && (editor !== null ? (
      <ShopkeeperForm key={editor} record={data.find(shop => shop.id === editor)}
        busy={busy} onCancel={page.closeEditor} onSave={page.save} />
    ) : (
      <AdminTable headers={['Shop / owner', 'Contact', 'Location', 'GSTIN', 'Actions']} empty="No shopkeepers yet." rows={data.map(shop => ({
        id: shop.id,
        cells: [
          <><p className="font-bold">{shop.shopName}</p><p className="text-xs">{shop.ownerName}</p></>,
          <><p>{shop.phone}</p><p className="text-xs">{shop.email}</p></>,
          [shop.address, shop.city, shop.state, shop.pincode].filter(Boolean).join(', '),
          shop.gstin || '—',
          <RecordActions disabled={busy} edit={() => page.openEditor(shop.id)} remove={() => page.confirmDelete(shop.id, shop.shopName)} />,
        ],
      }))} />
    ))}
  </>;
}
