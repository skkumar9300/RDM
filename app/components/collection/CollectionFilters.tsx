import type { CollectionFiltersState } from './useCollectionFilters';

export function CollectionFilters({ filters }: { filters: CollectionFiltersState }) {
  const { categories, activeCategory, setSelectedCategory, packOptions, selectedPackFilter, selectedPungency, ceiling, maxPrice, setPriceLimit,
    handlePackFilterToggle, handlePungencyToggle, handleResetFilters } = filters;

  return (
    <aside className="lg:col-span-1 bg-surface-container-lowest p-6 rounded-2xl filigree-gold-frame space-y-7 sticky top-28">
      <div className="flex items-center justify-between pb-4 border-b border-outline-variant/30">
        <h2 className="text-base font-title font-bold text-primary flex items-center gap-2">
          <span className="material-symbols-outlined text-[20px]">tune</span>
          Refine Pantry
        </h2>
        <button
          onClick={handleResetFilters}
          className="text-xs text-secondary underline hover:text-primary transition-colors font-bold"
        >
          Reset All
        </button>
      </div>

      {/* Filter 1: Categories */}
      <div className="space-y-3">
        <label className="block text-sm font-bold text-on-surface">Categories</label>
        <div className="space-y-1 text-xs">
          {categories.map((cat) => (
            <label
              key={cat.name}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                activeCategory === cat.name
                  ? 'bg-surface-container-low font-bold text-primary'
                  : 'hover:bg-surface-container-low text-on-surface-variant'
              }`}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="spice_category"
                  checked={activeCategory === cat.name}
                  onChange={() => setSelectedCategory(cat.name)}
                  className="text-primary focus:ring-primary h-3.5 w-3.5 border-outline"
                />
                {cat.name === 'All Spices' ? 'All products' : cat.name}
              </span>
              <span className="text-[11px] text-on-surface-variant bg-surface-container px-2 py-0.5 rounded-full">
                {cat.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Filter 2: Pack Sizes */}
      <div className="space-y-3 pt-4 border-t border-outline-variant/30">
        <label className="block text-sm font-bold text-on-surface">Pack Sizes</label>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {packOptions.map(size => (
            <label
              key={size}
              className={`flex items-center gap-2 p-2 border rounded-lg cursor-pointer transition-colors bg-surface-container-lowest ${
                selectedPackFilter.includes(size)
                  ? 'border-primary text-primary font-bold'
                  : 'border-outline-variant/50 text-on-surface hover:border-primary'
              }`}
            >
              <input
                type="checkbox"
                checked={selectedPackFilter.includes(size)}
                onChange={() => handlePackFilterToggle(size)}
                className="rounded text-primary focus:ring-primary h-3.5 w-3.5 border-outline"
              />
              {size}
            </label>
          ))}
        </div>
      </div>

      {/* Filter 3: Taste & Pungency */}
      <div className="space-y-3 pt-4 border-t border-outline-variant/30">
        <label className="block text-sm font-bold text-on-surface">Pungency &amp; Aroma</label>
        <div className="space-y-2 text-xs">
          {[
            { label: 'Mild Aromatic', dot: 'bg-secondary' },
            { label: 'Medium Spicy', dot: 'bg-tertiary-container' },
            { label: 'Extra Fiery Kashmiri Hot', dot: 'bg-primary-container' },
          ].map((item) => (
            <label key={item.label} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedPungency.includes(item.label)}
                onChange={() => handlePungencyToggle(item.label)}
                className="rounded text-primary focus:ring-primary h-3.5 w-3.5 border-outline"
              />
              <span className="inline-flex items-center gap-1.5 text-on-surface font-medium">
                <span className={`w-2 h-2 rounded-full ${item.dot}`}></span>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Filter 4: Price Range Slider */}
      <div className="space-y-3 pt-4 border-t border-outline-variant/30">
        <div className="flex justify-between items-center text-xs font-bold">
          <span>Max Price</span>
          <span className="text-primary font-bold">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min="50"
          max={ceiling}
          step="50"
          value={maxPrice}
          onChange={(e) => setPriceLimit(parseInt(e.target.value, 10))}
          className="w-full h-1.5 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-[11px] text-on-surface-variant">
          <span>₹50</span>
          <span>₹600</span>
          <span>₹{ceiling.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Origin Assurance Box */}
      <div className="pt-4 border-t border-outline-variant/30">
        <div className="bg-surface-container p-3.5 rounded-xl border border-secondary/20 flex gap-3 items-start">
          <span className="material-symbols-outlined text-secondary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            shield
          </span>
          <div>
            <h4 className="font-bold text-xs text-on-surface">Agmark &amp; FSSAI Lab Verified</h4>
            <p className="text-[11px] text-on-surface-variant mt-0.5 leading-snug">
              Every batch tested for adulteration, pesticide residue, and volatile essential oils.
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
