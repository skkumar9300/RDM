import { ArrowUpRight, Clock3, IndianRupee, Package, ReceiptText, RefreshCw, UsersRound } from 'lucide-react';
import { api } from '../../api/client';
import type { AdminDashboard, CatalogCategory } from '../../types';
import { money, PageStatus } from '../shared/ui';
import { useAdminData, type PageProps } from '../shared/useAdminData';
import { OrderActivity } from './OrderActivity';
import { RecentOrders } from './RecentOrders';

const count = new Intl.NumberFormat('en-IN');
const calendarDate = new Intl.DateTimeFormat('en-IN', {
  weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'Asia/Kolkata',
});

async function loadDashboard() {
  const [summary, catalog] = await Promise.all([
    api<AdminDashboard>('/admin/dashboard'),
    api<{ categories: CatalogCategory[] }>('/admin/catalog-overview'),
  ]);

  return { summary, catalogCategories: catalog.categories };
}

type Props = PageProps & {
  name: string;
  openOrders: (id?: string) => void;
  openProducts: () => void;
  openCategories: () => void;
};

export function DashboardPage({ name, onSessionExpired, openOrders, openProducts, openCategories }: Props) {
  const { data, error, refresh } = useAdminData(loadDashboard, onSessionExpired);
  const firstName = name.trim().split(/\s+/)[0];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-[#58665b]">{calendarDate.format(new Date())}</p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-[-0.04em] sm:text-[2rem]">Welcome back, {firstName}</h1>
        </div>
        <button type="button" onClick={() => void refresh()}
          className="inline-flex items-center gap-2 rounded-xl border border-[#dfe5dc] bg-white px-3.5 py-2.5 text-xs font-extrabold text-[#365b40] hover:bg-[#eaf0e7]">
          <RefreshCw size={15} aria-hidden="true" /> Refresh
        </button>
      </div>
      <PageStatus loading={!data} error={error} retry={refresh} />
      {data && (
        <>
          <DashboardStats summary={data.summary} />
          <div className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(16rem,1fr)]">
            <OrderActivity activity={data.summary.activity} />
            <BestSellers products={data.summary.bestSellers} openProducts={openProducts} />
          </div>
          <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(16rem,1fr)]">
            <RecentOrders orders={data.summary.recentOrders} open={openOrders} />
            <TopCustomers customers={data.summary.topCustomers} />
          </div>
          <CatalogOverview categories={data.catalogCategories} openCategories={openCategories} />
        </>
      )}
    </>
  );
}

function CatalogOverview({ categories, openCategories }: { categories: CatalogCategory[]; openCategories: () => void }) {
  return (
    <section aria-labelledby="catalog-overview-heading" className="rounded-2xl border border-[#e0e6dd] bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="catalog-overview-heading" className="text-base font-extrabold tracking-tight">Catalog overview</h2>
        <button type="button" onClick={openCategories}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#e0e6dd] px-2.5 py-1.5 text-xs font-bold text-[#365b40] hover:bg-[#f0f4ee]">
          Manage categories <ArrowUpRight size={14} aria-hidden="true" />
        </button>
      </div>
      {categories.length === 0 ? (
        <p className="mt-4 text-sm text-[#516054]">No categories have been added yet.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map(category => (
            <li key={category.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-[#e8ede4] bg-[#f8faf7] p-2">
              <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#eaf0e5] text-[#49644d]">
                {category.image
                  ? <img className="size-full object-cover" src={category.image} alt="" loading="lazy" />
                  : <Package size={20} aria-hidden="true" />}
              </div>
              <div className="min-w-0">
                <p className="wrap-break-word text-sm font-bold">{category.name}</p>
                <p className="mt-1 text-xs text-[#516054]">
                  {count.format(category.productCount)} {category.productCount === 1 ? 'product' : 'products'}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function DashboardStats({ summary }: { summary: AdminDashboard }) {
  const stats = [
    { label: 'Order value', value: money(summary.orderValue), icon: IndianRupee, tone: 'bg-[#f5ead8] text-[#70501f]', badge: 'bg-[#fbf3e6]' },
    { label: 'Orders placed', value: count.format(summary.orders), icon: ReceiptText, tone: 'bg-[#e7efe2] text-[#3d6040]', badge: 'bg-[#f0f5eb]' },
    { label: 'Pending orders', value: count.format(summary.pendingOrders), icon: Clock3, tone: 'bg-[#f4e7e7] text-[#775051]', badge: 'bg-[#f9efef]' },
    { label: 'Customers', value: count.format(summary.customers), icon: UsersRound, tone: 'bg-[#e8edf7] text-[#425b77]', badge: 'bg-[#f0f3fa]' },
    { label: 'Products', value: count.format(summary.products), icon: Package, tone: 'bg-[#eae6f4] text-[#5b4e78]', badge: 'bg-[#f3f0f8]' },
  ];

  return (
    <section aria-label="All-time store totals" className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {stats.map(({ label, value, icon: Icon, tone, badge }) => (
        <div key={label} className={`min-w-0 rounded-2xl p-3.5 sm:p-4 ${tone}`}>
          <span className={`mb-3 grid size-8 place-items-center rounded-lg ${badge}`}><Icon size={17} strokeWidth={1.9} aria-hidden="true" /></span>
          <p className="text-xs font-bold">{label}</p>
          <p className="mt-1 break-words text-xl font-extrabold tracking-[-0.045em] text-[#202a23] tabular-nums sm:text-2xl">{value}</p>
        </div>
      ))}
    </section>
  );
}

function BestSellers({ products, openProducts }: { products: AdminDashboard['bestSellers']; openProducts: () => void }) {
  return (
    <section aria-labelledby="best-sellers-heading" className="min-w-0 rounded-2xl border border-[#e0e6dd] bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <h2 id="best-sellers-heading" className="text-base font-extrabold tracking-tight">Best sellers</h2>
        <button type="button" onClick={openProducts}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-bold text-[#365b40] hover:bg-[#f0f4ee]">
          Products <ArrowUpRight size={13} aria-hidden="true" />
        </button>
      </div>
      {products.length === 0 ? (
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#fbf6ed] p-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#f4e8d3] text-[#765524]"><Package size={18} aria-hidden="true" /></span>
          <p className="text-sm font-semibold text-[#64563e]">Products will appear here after the first order.</p>
        </div>
      ) : (
        <ul className="mt-2 divide-y divide-[#eef1eb]">
          {products.map(product => (
            <li key={product.name} className="flex min-w-0 items-center gap-3 py-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#f8f0e2] text-[#765524]">
                <Package size={17} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 break-words text-sm font-bold">{product.name}</span>
              <span className="shrink-0 rounded-lg bg-[#eef3eb] px-2 py-1 text-xs font-bold text-[#43624a]">{count.format(product.units)} sold</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function TopCustomers({ customers }: { customers: AdminDashboard['topCustomers'] }) {
  return (
    <section aria-labelledby="customers-heading" className="rounded-2xl border border-[#e0e6dd] bg-white p-4 sm:p-5">
      <h2 id="customers-heading" className="text-base font-extrabold tracking-tight">Top customers</h2>
      {customers.length === 0 ? (
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-[#f4f7fb] p-3.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#e8edf7] text-[#4d6784]"><UsersRound size={18} aria-hidden="true" /></span>
          <p className="text-sm font-semibold text-[#4b5f75]">Customers will appear here as they place orders.</p>
        </div>
      ) : (
        <ul className="mt-2 divide-y divide-[#eef1eb]">
          {customers.map((customer, index) => (
            <li key={index} className="flex min-w-0 items-center gap-3 py-3">
              <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-[#e8edf7] text-xs font-extrabold text-[#405b78]">
                {customer.name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()}
              </span>
              <span className="min-w-0 flex-1 break-words text-sm font-bold">{customer.name}</span>
              <span className="shrink-0 whitespace-nowrap text-xs font-semibold text-[#58665b]">{count.format(customer.orders)} {customer.orders === 1 ? 'order' : 'orders'}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
