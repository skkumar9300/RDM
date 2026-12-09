import React from 'react';

interface QuantityStepperProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  min?: number;
  size?: 'sm' | 'md';
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  size = 'md',
}) => {
  const btnSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const iconSize = size === 'sm' ? 'text-[14px]' : 'text-[16px]';
  const textSize = size === 'sm' ? 'text-xs w-7' : 'text-xs sm:text-sm w-8';

  return (
    <div className="flex items-center border border-outline-variant/70 rounded-full bg-white shadow-2xs">
      <button
        onClick={onDecrease}
        disabled={quantity <= min}
        className={`${btnSize} flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors disabled:opacity-30 active:scale-95`}
        aria-label="Decrease quantity"
      >
        <span className={`material-symbols-outlined ${iconSize}`}>remove</span>
      </button>

      <span className={`${textSize} text-center font-bold text-on-surface select-none`}>
        {quantity}
      </span>

      <button
        onClick={onIncrease}
        className={`${btnSize} flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors active:scale-95`}
        aria-label="Increase quantity"
      >
        <span className={`material-symbols-outlined ${iconSize}`}>add</span>
      </button>
    </div>
  );
};
