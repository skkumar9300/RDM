import { useEffect, useState } from 'react';
import { readLocal } from './storage';
import type { ShowToast } from './useToasts';

export function useStorePreferences(showToast: ShowToast) {
  const [wishlist, setWishlist] = useState<string[]>(() => readLocal('rdm_wishlist', []));
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('rdm_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const isWishlisted = (id: string) => wishlist.includes(id);
  const toggleWishlist = (id: string) => {
    const exists = isWishlisted(id);
    setWishlist(previous => exists ? previous.filter(item => item !== id) : [...previous, id]);
    showToast(exists ? 'Removed from favorites' : 'Saved to your spice favorites', exists ? 'info' : 'success');
  };

  return { wishlist, isWishlisted, toggleWishlist, isAuthOpen, setIsAuthOpen };
}
