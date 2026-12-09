import React from 'react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-primary text-on-primary py-1.5 px-4 text-center border-b border-outline-variant/30 text-xs font-semibold tracking-wider">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-3 flex-wrap text-[11px] sm:text-xs">
        <span className="flex items-center gap-1">
          <span className="material-symbols-outlined text-[15px] text-tertiary-fixed">verified</span>
          AGMARK SPECIAL GRADE CERTIFIED
        </span>
        <span className="opacity-40 hidden sm:inline">|</span>
        <span className="hidden md:inline">✨ Free Express Shipping on Masala &amp; Grocery orders above ₹499</span>
        <span className="opacity-40 hidden md:inline">|</span>
        <span>
          Use Code: <strong className="underline decoration-on-tertiary-container decoration-2 underline-offset-2">SHUDDHA10</strong> for 10% Off
        </span>
      </div>
    </div>
  );
};
