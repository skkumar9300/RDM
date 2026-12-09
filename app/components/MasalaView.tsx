import React from 'react';
import { ProductCatalog } from './ProductCatalog';

export const MasalaView: React.FC = () => {
  return (
    <ProductCatalog
      productType="masala"
      title="Pure Heritage Masale & Spices"
      subtitle="Explore spices and masala blends from the Rajdhara catalog."
      tagline="100% Agmark Special Grade Certified"
      taglineIcon="verified"
      bannerInfo={{
        title: 'Custom Pack & Bulk Quantity Selection',
        description:
          'Select any pack size from 100g to 2kg, or use the (+) (-) and bulk multiplier buttons to add customized wholesale quantities for home and hotel pantries.',
        icon: 'scale',
      }}
      switchTarget={{
        label: 'Switch to Grocery Items',
        icon: 'shopping_cart',
        view: 'grocery',
      }}
    />
  );
};
