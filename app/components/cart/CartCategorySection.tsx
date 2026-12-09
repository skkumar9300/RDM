import React from 'react';
import { CartItem } from '../../types';
import { CartItemRow } from './CartItemRow';

interface CartCategorySectionProps {
  title: string;
  subtitle: string;
  type: 'masala' | 'grocery';
  icon: string;
  items: CartItem[];
  subtotal: number;
  onExploreMore: () => void;
}

export const CartCategorySection: React.FC<CartCategorySectionProps> = ({
  title,
  subtitle,
  type,
  icon,
  items,
  subtotal,
  onExploreMore,
}) => {
  const isGrocery = type === 'grocery';
  const borderColor = isGrocery ? 'border-secondary/25' : 'border-primary/25';
  const headerBg = isGrocery ? 'bg-secondary/10' : 'bg-primary/10';
  const headerBorder = isGrocery ? 'border-secondary/20' : 'border-primary/20';
  const badgeBg = isGrocery ? 'bg-secondary' : 'bg-primary';
  const textColor = isGrocery ? 'text-secondary' : 'text-primary';
  const footerBg = isGrocery ? 'bg-secondary/5' : 'bg-primary/5';
  const footerBorder = isGrocery ? 'border-secondary/15' : 'border-primary/15';

  return (
    <div className={`bg-surface-container-lowest rounded-2xl border-2 ${borderColor} shadow-xs overflow-hidden`}>
      {/* Category Header */}
      <div className={`p-4 sm:p-5 ${headerBg} border-b ${headerBorder} flex items-center justify-between`}>
        <div className="flex items-center gap-2.5">
          <div className={`w-8 h-8 rounded-full ${badgeBg} text-white flex items-center justify-center shadow-xs`}>
            <span className="material-symbols-outlined text-[18px]">{icon}</span>
          </div>
          <div>
            <h3 className={`font-headline text-base sm:text-lg font-bold ${textColor} flex items-center gap-2`}>
              {title}
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${badgeBg} text-white font-sans`}>
                {items.length} {items.length === 1 ? 'item' : 'items'}
              </span>
            </h3>
            <p className="text-[11px] text-on-surface-variant">{subtitle}</p>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-outline uppercase font-bold block">Section Subtotal</span>
          <span className={`text-sm sm:text-base font-bold ${textColor} font-headline`}>
            ₹{subtotal}
          </span>
        </div>
      </div>

      {/* Items List or Empty state */}
      {items.length === 0 ? (
        <div className="p-6 text-center text-xs text-on-surface-variant space-y-2">
          <p>No {title.toLowerCase()} added yet.</p>
          <button
            onClick={onExploreMore}
            className={`text-xs font-bold ${textColor} hover:underline inline-flex items-center gap-1`}
          >
            <span className="material-symbols-outlined text-[14px]">add</span>
            Browse {title}
          </button>
        </div>
      ) : (
        <div className="divide-y divide-outline-variant/20">
          {items.map((item) => (
            <CartItemRow
              key={`${item.productId}-${item.selectedPackSize}`}
              item={item}
              isGrocery={isGrocery}
            />
          ))}
        </div>
      )}

      {/* Footer Quick Action */}
      <div className={`p-3 ${footerBg} border-t ${footerBorder} flex justify-between items-center text-xs`}>
        <button
          onClick={onExploreMore}
          className={`font-bold ${textColor} hover:underline flex items-center gap-1`}
        >
          <span className="material-symbols-outlined text-[14px]">add_circle</span>
          Add More {title}
        </button>
        <span className="text-[11px] text-outline">
          {isGrocery ? 'Fresh Batch Guaranteed' : 'Aroma-Locked Packaging'}
        </span>
      </div>
    </div>
  );
};
