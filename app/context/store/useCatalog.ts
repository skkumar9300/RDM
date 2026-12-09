import { useCallback, useEffect, useState } from 'react';
import { api } from '../../api/client';
import type { Category, SpiceProduct } from '../../types';

type Catalog = { products: SpiceProduct[]; categories: Category[]; whatsappNumber: string };

export function useCatalog() {
  const [{ products, categories, whatsappNumber }, setCatalog] = useState<Catalog>({ products: [], categories: [], whatsappNumber: '' });
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState('');

  const refreshCatalog = useCallback(async () => {
    try {
      setCatalog(await api<Catalog>('/catalog'));
      setCatalogError('');
    } catch (error) {
      setCatalogError(error instanceof Error ? error.message : 'Could not load the catalog.');
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('focus', refreshCatalog);
    void refreshCatalog();
    return () => window.removeEventListener('focus', refreshCatalog);
  }, [refreshCatalog]);

  const getProductById = (id: string) => products.find(product => product.id === id);
  const whatsappLink = (message: string) => whatsappNumber ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}` : undefined;

  return { products, categories, whatsappNumber, whatsappLink, catalogLoading, catalogError, refreshCatalog, getProductById };
}
