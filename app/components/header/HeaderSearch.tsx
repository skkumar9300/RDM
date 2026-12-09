import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

export const HeaderSearch: React.FC = () => {
  const { products, navigateToProduct, setSearchQuery, setActiveView } = useApp();

  const [searchInput, setSearchInput] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);

  const filteredItems = searchInput.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchInput.toLowerCase()) ||
          p.origin.toLowerCase().includes(searchInput.toLowerCase()) ||
          p.category.toLowerCase().includes(searchInput.toLowerCase())
      )
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput);
      setActiveView('masala');
      setShowSearchResults(false);
    }
  };

  return (
    <div className="relative hidden md:block w-36 lg:w-44 xl:w-56">
      <form onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Search spices, snacks..."
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value);
            setShowSearchResults(true);
          }}
          onFocus={() => setShowSearchResults(true)}
          className="w-full bg-surface-container-lowest border border-outline-variant/50 rounded-full py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary placeholder:text-outline transition-all"
        />
        <span className="material-symbols-outlined absolute left-2.5 top-2 text-outline text-[16px]">
          search
        </span>
      </form>

      {/* Autocomplete Dropdown */}
      {showSearchResults && filteredItems.length > 0 && (
        <div
          className="absolute top-full left-0 right-0 mt-2 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 p-2 z-50 max-h-72 overflow-y-auto"
          onMouseLeave={() => setShowSearchResults(false)}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider text-outline px-3 py-1">
            Matching Items ({filteredItems.length})
          </div>
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                navigateToProduct(item.id);
                setShowSearchResults(false);
                setSearchInput('');
              }}
              className="w-full text-left p-2 rounded-lg hover:bg-surface-container flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-8 h-8 rounded object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[8px] font-bold px-1.5 rounded ${
                      item.productType === 'grocery'
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'bg-primary-container text-white'
                    }`}
                  >
                    {item.productType === 'grocery' ? 'Grocery' : 'Masala'}
                  </span>
                  <p className="text-xs font-bold text-on-surface truncate">{item.name}</p>
                </div>
                <p className="text-[10px] text-secondary">₹{item.packSizes[0]?.price}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
