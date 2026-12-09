import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { MasalaView } from './components/MasalaView';
import { GroceryView } from './components/GroceryView';
import { CollectionView } from './components/CollectionView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartView } from './components/CartView';
import { CheckoutView } from './components/CheckoutView';
import { AdminPortal } from './admin/AdminPortal';
import { AuthModal } from './components/AuthModal';
import { Toast } from './ui/Toast';

const AppContent: React.FC = () => {
  const { activeView, catalogError, refreshCatalog } = useApp();

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      {/* Top Header shown on customer store screens */}
      {activeView !== 'admin' && <Header />}

      {/* Main View Router */}
      <main className="flex-grow">
        {activeView !== 'admin' && catalogError && (
          <div role="alert" className="flex flex-wrap items-center justify-center gap-3 border-b border-error/25 bg-error-container/35 px-4 py-3 text-sm text-error">
            <span>{catalogError}</span>
            <button className="font-bold underline" onClick={() => void refreshCatalog()}>Retry loading catalog</button>
          </div>
        )}
        {activeView === 'home' && <HomeView />}
        {activeView === 'masala' && <MasalaView />}
        {activeView === 'grocery' && <GroceryView />}
        {activeView === 'collection' && <CollectionView />}
        {activeView === 'product-detail' && <ProductDetailView />}
        {activeView === 'cart' && <CartView />}
        {activeView === 'checkout' && <CheckoutView />}
        {activeView === 'admin' && <AdminPortal />}
      </main>

      {/* Shared Heritage Footer for Storefront */}
      {activeView !== 'admin' && <Footer />}

      {/* Global Modals & Overlays */}
      <AuthModal />
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
