import { useState } from 'react';
import { api } from '../../api/client';
import { useApp } from '../../context/AppContext';
import type { CustomerOrder, Shopkeeper } from '../../types';
import { PageStatus, PageTitle } from '../shared/ui';
import { useAdminData, type PageProps } from '../shared/useAdminData';
import { OrderForm } from './OrderForm';
import { OrderTable } from './OrderTable';

async function loadOrders() {
  const [orders, shopkeepers] = await Promise.all([
    api<CustomerOrder[]>('/admin/orders'),
    api<Shopkeeper[]>('/admin/shopkeepers'),
  ]);
  return { orders, shopkeepers };
}

export function OrderPage({ initialOrder, onSessionExpired }: PageProps & { initialOrder?: string }) {
  const page = useAdminData(loadOrders, onSessionExpired);
  const { showToast } = useApp();
  const [selectedId, setSelectedId] = useState(initialOrder);
  const order = page.data?.orders.find(order => order.id === selectedId);

  function open(id?: string) {
    setSelectedId(id);
    page.clearError();
  }

  function save(value: unknown) {
    if (!order) return Promise.resolve();
    return page.run(async () => {
      await api('/admin/orders/' + encodeURIComponent(order.id), 'PATCH', value);
      open();
      showToast('Changes saved.');
      await page.refresh();
    });
  }

  return <>
    <PageTitle title="Orders" />
    <PageStatus loading={!page.data} error={page.error} retry={page.refresh} />
    {page.data && (order ? (
      <OrderForm key={order.id} order={order} shopkeepers={page.data.shopkeepers}
        busy={page.busy} onCancel={() => open()} onSave={save} />
    ) : (
      <OrderTable orders={page.data.orders} open={open} />
    ))}
  </>;
}
