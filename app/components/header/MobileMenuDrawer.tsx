import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

interface MobileMenuDrawerProps {
  onClose: () => void;
  onScrollToBestSellers: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  onClose,
  onScrollToBestSellers,
}) => {
  const { activeView, setActiveView, setSearchQuery, whatsappNumber, whatsappLink } = useApp();
  const [mobileSearch, setMobileSearch] = useState('');

  const handleMobileSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobileSearch.trim()) {
      setSearchQuery(mobileSearch);
      setActiveView('masala');
      onClose();
    }
  };

  const handleNav = (callback: () => void) => {
    callback();
    onClose();
  };

  return (
    <div className="lg:hidden border-t border-outline-variant/30 bg-surface px-4 py-4 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-200">
      {/* Mobile Search Bar */}
      <form onSubmit={handleMobileSearch} className="relative">
        <input
          type="text"
          placeholder="Search Haldi, Bhujia, Biscuits..."
          value={mobileSearch}
          onChange={(e) => setMobileSearch(e.target.value)}
          className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-full py-2 pl-9 pr-3 text-xs focus:outline-none focus:border-primary placeholder:text-outline"
        />
        <span className="material-symbols-outlined absolute left-2.5 top-2.5 text-outline text-[18px]">
          search
        </span>
      </form>

      <div className="flex flex-col space-y-1.5 pt-1">
        {/* Home */}
        <button
          onClick={() =>
            handleNav(() => {
              setActiveView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            })
          }
          className={`text-left py-2.5 px-3 rounded-lg font-bold text-sm transition-colors cursor-pointer ${
            activeView === 'home'
              ? 'bg-primary/10 text-primary'
              : 'text-on-surface hover:bg-surface-container'
          }`}
        >
          Home
        </button>

        {/* Masala Category */}
        <button
          onClick={() =>
            handleNav(() => {
              setActiveView('masala');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            })
          }
          className={`text-left py-2.5 px-3 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 cursor-pointer ${
            activeView === 'masala'
              ? 'bg-primary text-white'
              : 'text-primary bg-primary/10 hover:bg-primary/20'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
          <span>Masala &amp; Pure Spices</span>
        </button>

        {/* Grocery Category */}
        <button
          onClick={() =>
            handleNav(() => {
              setActiveView('grocery');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            })
          }
          className={`text-left py-2.5 px-3 rounded-lg font-bold text-sm transition-colors flex items-center gap-2 cursor-pointer ${
            activeView === 'grocery'
              ? 'bg-secondary text-white'
              : 'text-secondary bg-secondary/10 hover:bg-secondary/20'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
          <span>Grocery Items &amp; Snacks</span>
        </button>

        {/* Best Sellers */}
        <button
          onClick={onScrollToBestSellers}
          className="text-left py-2.5 px-3 rounded-lg font-medium text-sm text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
        >
          Best Sellers
        </button>

        {/* WhatsApp Order */}
        {whatsappNumber && <a
          href={whatsappLink("Namaste Rajdhara! I would like to order Masala and Grocery products.")}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 py-2.5 px-3 rounded-lg font-bold text-sm text-emerald-800 bg-emerald-50 hover:bg-emerald-100 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px] text-emerald-600">chat</span>
          <span>WhatsApp Quick Order</span>
        </a>}

        {/* Admin Switcher */}
        <div className="pt-2 border-t border-outline-variant/20 mt-2">
          <button
            onClick={() =>
              handleNav(() =>
                setActiveView(activeView === 'admin' ? 'home' : 'admin')
              )
            }
            className="w-full text-left py-2.5 px-3 rounded-lg font-medium text-sm text-secondary hover:bg-secondary/10 flex items-center gap-2 transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">admin_panel_settings</span>
            <span>{activeView === 'admin' ? 'Return to Customer Store' : 'Admin Portal & Orders'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
