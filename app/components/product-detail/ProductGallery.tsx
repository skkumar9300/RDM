import type { SpiceProduct } from '../../types';
import { useState } from 'react';

export function ProductGallery({ product }: { product: SpiceProduct }) {
  const [activeThumbnail, setActiveThumbnail] = useState('image');
  const [isZoomOpen, setIsZoomOpen] = useState(false);

  return (
    <div className="lg:col-span-6 space-y-4">
      <div className="relative bg-surface-container-lowest rounded-2xl border border-outline-variant/40 custom-shadow p-6 sm:p-8 flex items-center justify-center overflow-hidden group">
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.badges.map(badge => <span key={badge} className="rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-on-primary shadow-xs">{badge}</span>)}
        </div>

        {/* Zoom Lens Icon */}
        <button
          onClick={() => setIsZoomOpen(true)}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 shadow-sm hover:bg-white flex items-center justify-center text-on-surface transition-transform hover:scale-105"
          title="Zoom visual"
        >
          <span className="material-symbols-outlined text-lg">zoom_in</span>
        </button>

        <div className="w-full max-w-sm aspect-[4/5] flex items-center justify-center py-4">
          {activeThumbnail === "image" && <img src={product.image} alt={product.altText} className="w-full h-full rounded-2xl object-contain" />}
          {activeThumbnail === "batch" && (
            <div className="w-full h-full rounded-2xl bg-surface-container flex flex-col items-center justify-center p-6 text-center border-2 border-dashed border-secondary/40">
              <span className="material-symbols-outlined text-5xl text-secondary mb-2">inventory_2</span>
              <h4 className="font-headline text-lg font-bold text-primary">{product.agmarkBatch}</h4>
              {product.fssaiLic && <p className="text-xs mt-1">FSSAI Licence {product.fssaiLic}</p>}
            </div>
          )}
          {activeThumbnail === "origin" && (
            <div className="w-full h-full rounded-2xl bg-surface-container flex flex-col items-center justify-center p-6 text-center border border-outline-variant/40">
              <span className="material-symbols-outlined text-5xl text-primary mb-2">map</span>
              <h4 className="font-headline text-lg font-bold text-primary">{product.origin}</h4>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        {[
          { id: 'image', label: 'Product image', icon: 'photo', color: 'text-primary' },
          ...(product.agmarkBatch ? [{ id: 'batch', label: 'Batch', icon: 'inventory_2', color: 'text-secondary' }] : []),
          ...(product.origin ? [{ id: 'origin', label: 'Origin', icon: 'map', color: 'text-on-surface-variant' }] : []),
        ].map((thumb) => (
          <button
            key={thumb.id}
            onClick={() => setActiveThumbnail(thumb.id)}
            className={`p-2 rounded-xl transition-all text-center ${
              activeThumbnail === thumb.id
                ? 'bg-surface-container-lowest border-2 border-primary shadow-xs'
                : 'bg-surface-container-lowest border border-outline-variant/50 hover:border-primary'
            }`}
          >
            <div className="h-14 rounded-lg bg-surface-low flex items-center justify-center mb-1">
              <span className={`material-symbols-outlined text-2xl ${thumb.color}`}>{thumb.icon}</span>
            </div>
            <span className={`text-[11px] font-bold block ${activeThumbnail === thumb.id ? 'text-primary' : 'text-on-surface'}`}>
              {thumb.label}
            </span>
          </button>
        ))}
      </div>

      {product.image.startsWith('/catalog-images/') && (
        <p className="text-xs text-on-surface-variant">
          Illustrative product photo. <a href="/catalog-images/credits.html" className="underline">Photo credits</a>
        </p>
      )}
      {isZoomOpen && (
        <div
          onClick={() => setIsZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
        >
          <div className="relative max-w-2xl w-full bg-white rounded-2xl overflow-hidden p-2">
            <button
              onClick={() => setIsZoomOpen(false)}
              className="absolute top-4 right-4 z-10 w-9 h-9 bg-black/60 text-white rounded-full flex items-center justify-center"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <img
              src={product.image}
              alt={product.altText}
              className="w-full h-auto rounded-xl object-contain max-h-[80vh]"
            />
            <div className="p-3 text-center text-xs font-bold text-on-surface">
              {product.name}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
