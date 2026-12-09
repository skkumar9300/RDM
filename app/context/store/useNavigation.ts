import { useEffect, useState } from 'react';
import type { ActiveView } from '../../types';

const viewFromUrl = (): ActiveView => window.location.pathname.replace(/\/$/, '') === '/admin' ? 'admin' : 'home';

export function useNavigation() {
  const [activeView, setView] = useState(viewFromUrl);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Spices');
  const [searchQuery, setSearchQuery] = useState('');

  const setActiveView = (view: ActiveView) => {
    if (view === 'admin' && viewFromUrl() !== 'admin') window.history.pushState(null, '', '/admin');
    if (view !== 'admin' && viewFromUrl() === 'admin') window.history.pushState(null, '', '/');
    setView(view);
  };

  useEffect(() => {
    const onPopState = () => setView(viewFromUrl());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToProduct = (id: string) => {
    setSelectedProductId(id);
    setActiveView('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const navigateToCategory = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setActiveView('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return { activeView, setActiveView, selectedProductId, setSelectedProductId, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery, navigateToProduct, navigateToCategory };
}
