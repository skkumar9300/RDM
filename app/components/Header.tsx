import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AnnouncementBar } from './header/AnnouncementBar';
import { HeaderSearch } from './header/HeaderSearch';
import { MobileMenuDrawer } from './header/MobileMenuDrawer';

export const Header: React.FC = () => {
  const {
    activeView,
    setActiveView,
    cartItemCount,
    cartSubtotal,
    setIsAuthOpen,
    currentUser,
    whatsappNumber,
    whatsappLink,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToBestSellers = () => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById('best-sellers')?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* 1. Top Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Main Top Navigation Bar */}
      <header className="bg-surface/95 border-b border-outline-variant/30 sticky top-0 z-40 shadow-xs backdrop-blur-md transition-all">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between h-18 sm:h-20 gap-2 sm:gap-4">
          
          {/* Brand Insignia & Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-primary hover:bg-surface-container rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle navigation"
            >
              <span className="material-symbols-outlined text-2xl">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="shrink-0 rounded-md cursor-pointer"
              aria-label="Rajdhara Masale and Grocery home"
            >
              <img
                src="/branding/rajdhara-logo.png"
                alt="Rajdhara Masale and Grocery"
                width={864}
                height={288}
                className="block h-auto w-28 min-[375px]:w-40 sm:w-48"
              />
            </button>
          </div>

          {/* Desktop Nav Links: Two Main Shopping Categories */}
          <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            <button
              onClick={() => {
                setActiveView('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3 py-1.5 rounded-full text-xs xl:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeView === 'home'
                  ? 'bg-primary/10 text-primary font-bold'
                  : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
              }`}
            >
              Home
            </button>

            {/* Shopping Category 1: Masala */}
            <button
              onClick={() => {
                setActiveView('masala');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                activeView === 'masala'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-primary hover:bg-primary/10 border border-primary/30'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
              <span>Masala</span>
            </button>

            {/* Shopping Category 2: Grocery Items */}
            <button
              onClick={() => {
                setActiveView('grocery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-bold transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                activeView === 'grocery'
                  ? 'bg-secondary text-white shadow-xs'
                  : 'text-secondary hover:bg-secondary/10 border border-secondary/30'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">shopping_cart</span>
              <span>Grocery Items</span>
            </button>

            <button
              onClick={scrollToBestSellers}
              className="px-3 py-1.5 rounded-full text-xs xl:text-sm font-semibold text-on-surface-variant hover:text-primary hover:bg-surface-container transition-all whitespace-nowrap cursor-pointer"
            >
              Best Sellers
            </button>
          </nav>

          {/* Right Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* WhatsApp Quick Link */}
            {whatsappNumber && <a
              href={whatsappLink("Namaste Rajdhara! I would like to order Masala and Grocery products.")}
              target="_blank"
              rel="noreferrer"
              className="hidden 2xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/70 transition-colors whitespace-nowrap"
              title="Order directly on WhatsApp"
            >
              <span className="material-symbols-outlined text-[17px] text-emerald-600">chat</span>
              <span>WhatsApp Order</span>
            </a>}

            {/* Search Autocomplete */}
            <HeaderSearch />

            {/* Admin Hub Switcher */}
            <button
              onClick={() => setActiveView(activeView === 'admin' ? 'home' : 'admin')}
              className={`p-2 xl:px-3 xl:py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                activeView === 'admin'
                  ? 'bg-secondary text-white shadow-sm'
                  : 'bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high border border-outline-variant/40'
              }`}
              title={activeView === 'admin' ? 'Customer View' : 'Admin Hub'}
            >
              <span className="material-symbols-outlined text-[17px]">
                {activeView === 'admin' ? 'storefront' : 'admin_panel_settings'}
              </span>
              <span className="hidden xl:inline">
                {activeView === 'admin' ? 'Customer View' : 'Admin Hub'}
              </span>
            </button>

            {/* Account Icon */}
            <button
              onClick={() => setIsAuthOpen(true)}
              className="p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-colors relative shrink-0 cursor-pointer"
              title={currentUser ? `Account for ${currentUser.name}` : 'Customer sign-in'}
              aria-label="Account"
            >
              <span className="material-symbols-outlined text-[21px]">person</span>
              {currentUser && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-secondary ring-2 ring-surface"></span>
              )}
            </button>

            {/* ONLY Cart Icon with Badge */}
            <button
              onClick={() => {
                setActiveView('cart');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="relative p-2.5 rounded-full bg-primary text-on-primary hover:bg-primary-dark transition-all duration-200 shadow-sm hover:shadow-md hover:scale-105 active:scale-95 flex items-center justify-center shrink-0 cursor-pointer"
              aria-label={`Shopping cart with ${cartItemCount} items`}
              title={`Cart (${cartItemCount} items${cartSubtotal > 0 ? ` • ₹${cartSubtotal}` : ''})`}
            >
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-secondary text-white text-[11px] font-bold h-5 min-w-5 px-1 rounded-full flex items-center justify-center shadow-xs border-2 border-surface">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>

        </div>

        {/* 3. Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <MobileMenuDrawer
            onClose={() => setMobileMenuOpen(false)}
            onScrollToBestSellers={scrollToBestSellers}
          />
        )}
      </header>
    </>
  );
};
