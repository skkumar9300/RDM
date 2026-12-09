import type { SpiceProduct } from '../../types';
import { useState } from 'react';

export function ProductInformation({ product }: { product: SpiceProduct }) {
  const [activeTab, setActiveTab] = useState<'sensory' | 'lab' | 'farm'>('sensory');

  if (product.productType === 'grocery') {
    const details = [
      ['Ingredients', product.ingredients],
      ['Storage', product.storage],
      ['Shelf life', product.shelfLife],
      ['FSSAI licence', product.fssaiLic],
    ].filter(([, value]) => value);

    if (details.length === 0) {
      return null;
    }

    return (
      <section className="mt-12 rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-6">
        <h2 className="font-headline text-lg font-bold text-primary">Product details</h2>
        <dl className="mt-3 grid gap-4 sm:grid-cols-2">
          {details.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-bold text-on-surface-variant">{label}</dt>
              <dd className="mt-1 text-sm">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  return (
    <div className="mt-16 bg-surface-container-lowest rounded-2xl border border-outline-variant/40 custom-shadow p-6 sm:p-8">
      <div className="border-b border-outline-variant/30 pb-4 mb-6 flex gap-6 sm:gap-8 text-xs sm:text-sm font-bold overflow-x-auto">
        <button
          onClick={() => setActiveTab('sensory')}
          className={`pb-4 -mb-4 flex items-center gap-1.5 whitespace-nowrap transition-colors ${
            activeTab === 'sensory'
              ? 'text-primary border-b-2 border-primary'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-base">description</span>
          Sensory &amp; Culinary Profile
        </button>
        <button
          onClick={() => setActiveTab('lab')}
          className={`pb-4 -mb-4 flex items-center gap-1.5 whitespace-nowrap transition-colors ${
            activeTab === 'lab'
              ? 'text-primary border-b-2 border-primary'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-base">biotech</span>
          Agmark &amp; Lab Purity Certificate
        </button>
        <button
          onClick={() => setActiveTab('farm')}
          className={`pb-4 -mb-4 flex items-center gap-1.5 whitespace-nowrap transition-colors ${
            activeTab === 'farm'
              ? 'text-primary border-b-2 border-primary'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-base">eco</span>
          Farm Origin &amp; Harvest
        </button>
      </div>

      {activeTab === 'sensory' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <h4 className="font-headline font-bold text-base sm:text-lg text-primary">Aroma &amp; Flavor Profile</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {product.sensoryProfile?.aroma || "—"}
            </p>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {product.sensoryProfile?.flavor}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs font-bold text-on-surface">Curcumin / Volatile:</span>
              <span className="bg-tertiary-fixed text-tertiary font-bold text-xs px-2.5 py-0.5 rounded">
                {product.curcuminOrVolatile || "—"}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-headline font-bold text-base sm:text-lg text-primary">Ingredients &amp; Processing</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {product.ingredients || "—"}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs font-bold text-on-surface">FSSAI Lic. No:</span>
              <span className="text-xs text-outline font-mono">{product.fssaiLic}</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-headline font-bold text-base sm:text-lg text-primary">Storage &amp; Freshness</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              {product.storage || "—"}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="text-xs font-bold text-secondary">Shelf Life:</span>
              <span className="text-xs text-on-surface">{product.shelfLife || "—"}</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'lab' && (
        <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/40 space-y-3 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-outline-variant/30">
            <span className="font-bold text-primary">Batch details {product.agmarkBatch || "—"}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <p className="text-outline">Active Compound</p>
              <p className="font-bold text-on-surface">{product.curcuminOrVolatile || "—"}</p>
            </div>
            <div>
              <p className="text-outline">Milling temperature</p>
              <p className="font-bold text-on-surface">{product.millingTemp || "—"}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'farm' && (
        <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant/40 space-y-2 text-xs">
          <h4 className="font-bold text-primary text-sm">Product origin</h4>
          <p className="text-on-surface-variant leading-relaxed">
            {product.origin || "Origin details are unavailable."}
          </p>
        </div>
      )}
    </div>
  );
}
