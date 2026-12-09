import React from 'react';
import { useApp } from '../../context/AppContext';

export const CartEmptyState: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-12 text-center max-w-xl mx-auto space-y-4 shadow-xs">
      <div className="w-20 h-20 rounded-full bg-surface-container mx-auto flex items-center justify-center text-primary">
        <span className="material-symbols-outlined text-4xl">shopping_basket</span>
      </div>
      <h2 className="font-headline text-2xl font-bold text-primary">Your Cart is Empty</h2>
      <p className="text-xs sm:text-sm text-on-surface-variant">
        Explore our stone-ground Masale or fresh Daily Grocery items to begin adding to your cart.
      </p>
      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          onClick={() => setActiveView('masala')}
          className="px-5 py-2.5 rounded-full bg-primary text-white font-bold text-xs sm:text-sm shadow-md hover:bg-primary-dark transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
          Shop Masala
        </button>
        <button
          onClick={() => setActiveView('grocery')}
          className="px-5 py-2.5 rounded-full bg-secondary text-white font-bold text-xs sm:text-sm shadow-md hover:bg-secondary-dark transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">shopping_cart</span>
          Shop Grocery
        </button>
      </div>
    </div>
  );
};
