import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export function CollectionAssurance() {
  const { products, whatsappNumber, whatsappLink } = useApp();
  const [showBatchDetails, setShowBatchDetails] = useState(false);

  return (
    <>
      <section className="bg-surface-container-low border-y border-outline-variant/30 py-12">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-surface-container-lowest filigree-gold-frame rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-2xl bg-primary-container/10 border border-primary/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl sm:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  verified_user
                </span>
              </div>
              <div>
                <span className="text-secondary font-bold text-xs tracking-wider uppercase">
                  Uncompromising Quality Commitment
                </span>
                <h2 className="text-xl sm:text-2xl font-headline font-bold text-primary mt-1">
                  Guaranteed 100% Pure or Money Back
                </h2>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1.5 max-w-2xl leading-relaxed">
                  Laboratory Tested for Purity &amp; Zero Artificial Adulteration. If our spices fail any accredited domestic food purity check, we refund 100% with no questions asked.
                </p>
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button
                onClick={() => setShowBatchDetails(true)}
                className="px-6 py-3 rounded-full bg-secondary text-white hover:bg-secondary/90 text-center text-xs font-bold transition-all shadow-sm"
              >
                View Batch Details
              </button>
              {whatsappNumber && <a
                href={whatsappLink("Namaste Spice Master! I have questions about spice purity and lab testing.")}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-on-primary text-center text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">chat</span>
                Ask Our Spice Master
              </a>}
            </div>
          </div>
        </div>
      </section>

      {/* Lab Reports Modal */}
      {showBatchDetails && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest max-w-lg w-full rounded-2xl p-6 border border-outline-variant/40 shadow-2xl relative">
            <button
              onClick={() => setShowBatchDetails(false)}
              className="absolute top-4 right-4 text-outline hover:text-on-surface p-1"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined">biotech</span>
              </div>
              <div>
                <h3 className="font-headline text-lg font-bold text-primary">Product batch details</h3>
                <p className="text-xs text-outline">Batch codes and product details from the catalog</p>
              </div>
            </div>
            <div className="max-h-64 space-y-3 overflow-y-auto text-xs text-on-surface">
              {products.filter(product => product.agmarkBatch).map(product => (
                <div key={product.id} className="rounded-lg border border-outline-variant/30 bg-surface-container-low p-3">
                  <p className="font-bold text-primary">{product.name} · {product.agmarkBatch}</p>
                  {product.curcuminOrVolatile && <p className="mt-1 text-on-surface-variant">{product.curcuminOrVolatile}</p>}
                </div>
              ))}
              {!products.some(product => product.agmarkBatch) && <p className="text-on-surface-variant">No batch details available.</p>}
            </div>
            <div className="mt-5 pt-4 border-t border-outline-variant/20 flex justify-end">
              <button
                onClick={() => setShowBatchDetails(false)}
                className="px-5 py-2 rounded-full bg-primary text-white text-xs font-bold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
