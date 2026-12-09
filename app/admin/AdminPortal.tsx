import { useState } from 'react';
import { AdminSignIn } from './auth/AdminSignIn';
import { useAdminSession, type Admin } from './auth/useAdminSession';
import { CategoryPage } from './categories/CategoryPage';
import { DashboardPage } from './dashboard/DashboardPage';
import { AdminHeader } from './layout/AdminHeader';
import { adminSections, AdminSidebar, type Section } from './layout/AdminSidebar';
import { OrderPage } from './orders/OrderPage';
import { ProductPage } from './products/ProductPage';
import { Notice } from './shared/ui';
import { ShopkeeperPage } from './shopkeepers/ShopkeeperPage';

export function AdminPortal() {
  const auth = useAdminSession();
  const admin = auth.session?.admin;

  if (admin) {
    return (
      <AdminWorkspace admin={admin} onSessionExpired={auth.expire} error={auth.error}
        busy={auth.busy} signOut={auth.signOut} />
    );
  }

  return (
    <AdminSignIn ready={Boolean(auth.session)} canRegister={Boolean(auth.session?.setupRequired)}
      error={auth.error} busy={auth.busy} registeredEmail={auth.registeredEmail}
      clearError={auth.clearError} retry={auth.refresh} submit={auth.submit} />
  );
}

function AdminWorkspace({ admin, error, onSessionExpired, busy, signOut }: {
  admin: Admin; error: string; onSessionExpired: () => void; busy: boolean; signOut: () => void;
}) {
  const [section, setSection] = useState<Section>('dashboard');
  const [selectedOrder, setSelectedOrder] = useState<string>();
  const sectionTitle = adminSections.find(item => item.id === section)?.label ?? 'Admin';

  function navigate(next: Section) {
    setSelectedOrder(undefined);
    setSection(next);
  }

  function openOrders(id?: string) {
    setSelectedOrder(id);
    setSection('orders');
  }

  return (
    <div className="min-h-screen bg-[#f4f6f1] font-body text-[#1e2921] lg:grid lg:grid-cols-[222px_minmax(0,1fr)]">
      <AdminSidebar section={section} navigate={navigate} busy={busy} signOut={signOut} />
      <div className="min-w-0">
        <AdminHeader name={admin.name} section={sectionTitle} />
        <div className="mx-auto max-w-[1540px] space-y-5 px-4 py-6 sm:px-7 lg:py-8">
          {error && <Notice message={error} />}
          {section === 'dashboard' && <DashboardPage name={admin.name} onSessionExpired={onSessionExpired} openOrders={openOrders}
            openProducts={() => navigate('products')} openCategories={() => navigate('categories')} />}
          {section === 'categories' && <CategoryPage onSessionExpired={onSessionExpired} />}
          {section === 'products' && <ProductPage onSessionExpired={onSessionExpired} />}
          {section === 'shopkeepers' && <ShopkeeperPage onSessionExpired={onSessionExpired} />}
          {section === 'orders' && <OrderPage onSessionExpired={onSessionExpired} initialOrder={selectedOrder} />}
        </div>
      </div>
    </div>
  );
}
