import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from './ProductCard';
import { ProductType } from '../types';

interface ProductCatalogProps {
  productType: ProductType;
  title: string;
  subtitle: string;
  tagline: string;
  taglineIcon: string;
  bannerInfo: {
    title: string;
    description: string;
    icon: string;
  };
  switchTarget: {
    label: string;
    icon: string;
    view: 'masala' | 'grocery';
  };
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  productType,
  title,
  subtitle,
  tagline,
  taglineIcon,
  bannerInfo,
  switchTarget,
}) => {
  const { products, categories: storeCategories, setActiveView } = useApp();

  const [selectedSubCategory, setSelectedSubCategory] = useState('');
  const categories = ['', ...storeCategories.filter(category => category.productType === productType).map(category => category.name)];
  const activeCategory = categories.includes(selectedSubCategory) ? selectedSubCategory : '';
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('Featured');

  const isGrocery = productType === 'grocery';
  const heroGradient = isGrocery
    ? 'from-secondary via-[#2d5240] to-secondary'
    : 'from-primary via-primary-container to-primary';
  const accentText = isGrocery ? 'text-secondary' : 'text-primary';
  const accentBg = isGrocery ? 'bg-secondary' : 'bg-primary';
  const accentBorder = isGrocery ? 'border-secondary/20' : 'border-primary/20';
  const accentLightBg = isGrocery ? 'bg-secondary/5' : 'bg-primary/5';

  // Filter products by type
  const typeProducts = useMemo(() => {
    return products.filter((p) =>
      isGrocery ? p.productType === 'grocery' : p.productType === 'masala' || !p.productType
    );
  }, [products, isGrocery]);

  // Apply category, search, and sorting
  const filteredProducts = useMemo(() => {
    return typeProducts
      .filter((p) => {
        // First category is "All"
        if (activeCategory && p.category !== activeCategory) {
          return false;
        }

        if (searchFilter.trim()) {
          const q = searchFilter.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          const matchOrigin = p.origin.toLowerCase().includes(q);
          const matchCat = p.category.toLowerCase().includes(q);
          if (!matchName && !matchDesc && !matchOrigin && !matchCat) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = a.packSizes[0]?.price || 0;
        const priceB = b.packSizes[0]?.price || 0;
        if (sortBy === 'Price: Low to High') return priceA - priceB;
        if (sortBy === 'Price: High to Low') return priceB - priceA;
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      });
  }, [typeProducts, activeCategory, searchFilter, sortBy]);

  return (
    <div className="w-full pb-16">
      {/* Hero Header Banner */}
      <div className={`bg-gradient-to-r ${heroGradient} text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-outline-variant/30 shadow-inner`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-amber-200 text-xs font-bold tracking-wider uppercase border border-white/20">
              <span className="material-symbols-outlined text-[15px]">{taglineIcon}</span>
              {tagline}
            </div>
            <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              {title}
            </h1>
            <p className="text-white/80 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="shrink-0">
            <button
              onClick={() => {
                setActiveView(switchTarget.view);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-5 py-2.5 rounded-full bg-white ${accentText} font-bold text-xs sm:text-sm hover:bg-surface-container transition-all shadow-md flex items-center gap-2 cursor-pointer`}
            >
              <span className="material-symbols-outlined text-[18px]">{switchTarget.icon}</span>
              {switchTarget.label}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-on-surface-variant mb-6">
          <button
            onClick={() => setActiveView('home')}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className={`font-bold ${accentText}`}>{title}</span>
        </div>

        {/* Filter Pills, Search & Sort Bar */}
        <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-4 mb-8 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Subcategory Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat || (isGrocery ? 'All Grocery' : 'All Masalas')}
                onClick={() => setSelectedSubCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? `${accentBg} text-white shadow-xs`
                    : 'bg-surface-container text-on-surface hover:bg-surface-container-high border border-outline-variant/40'
                }`}
              >
                {cat || (isGrocery ? 'All Grocery' : 'All Masalas')}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-60">
              <input
                type="text"
                placeholder="Search items..."
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/60 rounded-full py-1.5 pl-8 pr-3 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-on-surface"
              />
              <span className="material-symbols-outlined absolute left-2.5 top-2 text-outline text-[16px]">
                search
              </span>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-surface-container-low border border-outline-variant/60 rounded-full py-1.5 px-3 text-xs font-bold text-on-surface focus:outline-none cursor-pointer"
            >
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Informative Guarantee Banner */}
        <div className={`mb-8 rounded-xl p-4 ${accentLightBg} border ${accentBorder} flex items-center justify-between gap-4 text-xs text-on-surface`}>
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full ${accentBg} text-white flex items-center justify-center shrink-0`}>
              <span className="material-symbols-outlined text-[16px]">{bannerInfo.icon}</span>
            </div>
            <div>
              <p className={`font-bold ${accentText}`}>{bannerInfo.title}</p>
              <p className="text-on-surface-variant text-[11px]">{bannerInfo.description}</p>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-surface-container-lowest rounded-2xl border border-outline-variant/40 p-8 space-y-3">
            <span className="material-symbols-outlined text-4xl text-outline">search_off</span>
            <h3 className={`font-headline text-lg font-bold ${accentText}`}>No Products Found</h3>
            <p className="text-xs text-on-surface-variant">
              Try adjusting your search query or reset your filter.
            </p>
            <button
              onClick={() => {
                setSelectedSubCategory(categories[0]);
                setSearchFilter('');
              }}
              className={`px-4 py-2 ${accentBg} text-white text-xs font-bold rounded-full transition-all cursor-pointer`}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
