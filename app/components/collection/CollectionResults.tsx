import { useState } from 'react';
import type { CollectionFiltersState } from './useCollectionFilters';
import { CollectionProduct } from './CollectionProduct';

export function CollectionResults({ filters }: { filters: CollectionFiltersState }) {
  const { categories, activeCategory, setSelectedCategory, sortBy, setSortBy, filteredProducts } = filters;
  const [visibleCount, setVisibleCount] = useState(9);
  const [packSelections, setPackSelections] = useState<Record<string, string>>({});

  return (
    <section className="lg:col-span-3 space-y-6">
      
      {/* Horizontal Filter Chips & Sort Toolbar */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl filigree-gold-frame flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Category Chips */}
        <div className="flex items-center gap-2 overflow-x-auto custom-scrollbar pb-1 sm:pb-0">
          {categories.map(category => {
            const isActive = category.name === activeCategory;
            return (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-primary text-on-primary shadow-xs'
                    : 'bg-surface-container-low hover:bg-surface-container text-on-surface border border-outline-variant/40'
                }`}
              >
                {category.name} ({category.count})
              </button>
            );
          })}
        </div>

        {/* Sort Dropdown */}
        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-outline-variant/20">
          <label htmlFor="sort_by" className="text-xs text-on-surface-variant flex items-center gap-1 font-bold">
            <span className="material-symbols-outlined text-[16px]">swap_vert</span>
            Sort by:
          </label>
          <select
            id="sort_by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-xs bg-surface-container-low border border-outline-variant/60 rounded-lg py-1.5 px-3 focus:ring-1 focus:ring-primary focus:border-primary text-on-surface"
          >
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Active Filter Indicator */}
      <div className="flex items-center justify-between text-xs text-on-surface-variant px-1">
        <p>
          Showing <span className="font-bold text-on-surface">{Math.min(visibleCount, filteredProducts.length)}</span> of{' '}
          <span className="font-bold text-on-surface">{filteredProducts.length}</span> products
        </p>
      </div>

      {/* Product Cards Grid: 3 Column on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProducts.slice(0, visibleCount).map(product => (
          <CollectionProduct key={product.id} product={product} packSelection={packSelections[product.id]}
            selectPack={size => setPackSelections(previous => ({ ...previous, [product.id]: size }))} />
        ))}
      </div>

      {/* Pagination & Load More Section */}
      {visibleCount < filteredProducts.length && (
        <div className="pt-10 flex flex-col items-center justify-center space-y-4">
          <div className="text-xs text-on-surface-variant">
            Showing <span className="font-bold text-on-surface">{visibleCount}</span> of{' '}
            <span className="font-bold text-on-surface">{filteredProducts.length}</span> Heritage Spice Varieties
          </div>
          <div className="w-64 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-300"
              style={{ width: `${(visibleCount / filteredProducts.length) * 100}%` }}
            ></div>
          </div>
          <button
            onClick={() => setVisibleCount(prev => prev + 6)}
            className="mt-2 px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-on-primary transition-all duration-200 text-xs font-bold flex items-center gap-2 active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">expand_more</span>
            Load More Spices
          </button>
        </div>
      )}
    </section>
  );
}
