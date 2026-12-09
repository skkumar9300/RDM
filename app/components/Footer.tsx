import React from 'react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { categories, navigateToCategory, whatsappNumber, whatsappLink } = useApp();

  return (
    <footer className="bg-surface-container-high border-t border-outline-variant/40 mt-auto" id="helpline">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-4">
            <img
              src="/branding/rajdhara-logo.png"
              alt="Rajdhara Masale and Grocery"
              width={864}
              height={288}
              loading="lazy"
              className="block h-auto w-64 max-w-full"
            />
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-sm leading-relaxed">
              Preserving centuries of Indian culinary heritage with pesticide-free, single-origin cold-processed spices direct from generational farmers in Salem, Guntur, and Rajasthan.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="px-3 py-1 rounded bg-surface-container border border-outline-variant/40 text-[11px] font-bold text-secondary">
                Agmark Special Certified
              </span>
              <span className="px-3 py-1 rounded bg-surface-container border border-outline-variant/40 text-[11px] font-bold text-secondary">
                FSSAI Lic. 12221027000189
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-primary font-bold pt-2">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">eco</span> Pure Soil
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">science</span> Zero Lead
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">local_shipping</span> Sealed Dispatch
              </span>
            </div>
          </div>

          {/* Sourcing Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-title text-base font-bold text-primary">Heritage &amp; Sourcing</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
              <li>
                <a href="#heritage" className="hover:text-primary underline transition-all">
                  About Our Heritage
                </a>
              </li>
              {categories.slice(0, 4).map(category => (
                <li key={category.id}>
                  <button onClick={() => navigateToCategory(category.name)} className="hover:text-primary underline transition-all text-left">{category.name}</button>
                </li>
              ))}
              <li>
                {whatsappNumber && <a
                  href={whatsappLink("Namaste! I am inquiring about Bulk & Wedding Spice Gifting.")}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary underline transition-all"
                >
                  Bulk &amp; Wedding Gifting
                </a>}
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-title text-base font-bold text-primary">Customer Care</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
              <li>
                <a href="#shipping" className="hover:text-primary underline transition-all">
                  Shipping &amp; Returns
                </a>
              </li>
              <li>
                <a href="#privacy" className="hover:text-primary underline transition-all">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#certificate" className="hover:text-primary underline transition-all">
                  Agmark Lab Certificates
                </a>
              </li>
              <li>
                {whatsappNumber && <a
                  href={whatsappLink("Namaste Rajdhara Masale!")}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-primary underline transition-all text-secondary font-semibold"
                >
                  Direct WhatsApp Helpline
                </a>}
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-title text-base font-bold text-primary">Rajdhara Masale Orders Desk</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">Contact Rajdhara Masale about catalog items and order details.</p>
            {whatsappNumber && <a href={whatsappLink("Namaste Rajdhara Masale! I have a question about my order.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-surface-container-low border border-outline-variant/30 px-3 py-2 text-xs font-bold text-secondary">
              <span className="material-symbols-outlined text-base">chat</span> WhatsApp Orders Desk
            </a>}
          </div>

        </div>

        {/* Copyright Bottom Bar */}
        <div className="pt-6 border-t border-outline-variant/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p>© 2024 Rajdhara Masale. Pure Indian Heritage Spices. All rights reserved. Agmark Certified.{' '}
            <a href="/catalog-images/credits.html" className="underline">Photo credits</a>
          </p>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-secondary">lock</span>
              256-Bit SSL Encrypted
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-secondary">local_shipping</span>
              SpeedPost Courier Express
            </span>
            <span>•</span>
            <span>Made with pride in India 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
