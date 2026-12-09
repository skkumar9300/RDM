import React from 'react';
import { ProductCatalog } from './ProductCatalog';

export const GroceryView: React.FC = () => {
  return (
    <ProductCatalog
      productType="grocery"
      title="Daily Grocery Items & Munchies"
      subtitle="Browse chai, agarbatti, sweets, namkeen and everyday groceries."
      tagline="Fresh Daily Essentials & Snacks Corner"
      taglineIcon="shopping_bag"
      bannerInfo={{
        title: 'Free Express Grocery Delivery On Orders Above ₹499',
        description:
          'Combine your favorite Masala spices and daily grocery snacks in a single cart for combined doorstep delivery.',
        icon: 'local_shipping',
      }}
      switchTarget={{
        label: 'Switch to Pure Masala',
        icon: 'local_fire_department',
        view: 'masala',
      }}
    />
  );
};
