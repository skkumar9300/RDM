import { useMemo, useState } from 'react';
import { useApp } from '../../context/AppContext';

export function useCollectionFilters() {
  const { products, categories: catalogCategories, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, showToast } = useApp();
  const [selectedPackFilter, setSelectedPackFilter] = useState<string[]>([]);
  const [selectedPungency, setSelectedPungency] = useState<string[]>([]);
  const [priceLimit, setPriceLimit] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<string>('Featured');

  const categories = [
    { name: 'All Spices', count: products.length },
    ...catalogCategories.map(category => ({ name: category.name, count: products.filter(product => product.categoryId === category.id).length })),
  ];
  const activeCategory = categories.some(category => category.name === selectedCategory) ? selectedCategory : 'All Spices';
  const packOptions = [...new Set(products.flatMap(product => product.packSizes.map(pack => pack.size)))];
  const ceiling = products.reduce((max, product) => Math.max(max, ...product.packSizes.map(pack => Math.ceil(pack.price))), 1200);
  const maxPrice = priceLimit ?? ceiling;

  const handlePackFilterToggle = (size: string) => {
    setSelectedPackFilter(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const handlePungencyToggle = (p: string) => {
    setSelectedPungency(prev =>
      prev.includes(p) ? prev.filter(item => item !== p) : [...prev, p]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory('All Spices');
    setSelectedPackFilter([]);
    setSelectedPungency([]);
    setPriceLimit(null);
    setSearchQuery('');
    setSortBy('Featured');
    showToast('Filters reset to default', 'info');
  };

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (activeCategory !== 'All Spices' && product.category !== activeCategory) return false;
      if (selectedPackFilter.length && !product.packSizes.some(pack => selectedPackFilter.includes(pack.size))) return false;
      if (selectedPungency.length && (!product.pungency || !selectedPungency.includes(product.pungency))) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesOrigin = product.origin.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        if (!matchesName && !matchesOrigin && !matchesDesc) return false;
      }

      // Max price filter (checks lowest pack size price)
      const minPrice = Math.min(...product.packSizes.map(s => s.price));
      if (minPrice > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      const priceA = a.packSizes[0]?.price || 0;
      const priceB = b.packSizes[0]?.price || 0;

      if (sortBy === 'Price: Low to High') return priceA - priceB;
      if (sortBy === 'Price: High to Low') return priceB - priceA;
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [products, activeCategory, searchQuery, maxPrice, sortBy, selectedPackFilter, selectedPungency]);

  return { categories, activeCategory, setSelectedCategory, packOptions, selectedPackFilter, selectedPungency, ceiling, maxPrice, setPriceLimit,
    handlePackFilterToggle, handlePungencyToggle, handleResetFilters, filteredProducts, sortBy, setSortBy };
}

export type CollectionFiltersState = ReturnType<typeof useCollectionFilters>;
