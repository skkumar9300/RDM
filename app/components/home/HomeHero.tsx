import { useApp } from '../../context/AppContext';

export function HomeHero() {
  const { setActiveView } = useApp();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-surface via-surface-container-low to-surface pt-8 pb-16 md:pt-14 md:pb-24 border-b border-outline-variant/20">
      {/* Subtle Royal Filigree Glow Elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-tertiary-fixed/30 blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 -left-20 w-80 h-80 rounded-full bg-primary-fixed/20 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        
        {/* Hero Copy */}
        <div className="lg:col-span-7 flex flex-col items-start z-10">
          {/* Heritage Seal Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant/60 shadow-xs mb-5">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">
              Heritage Rajasthani &amp; Salem Provenance
            </span>
          </div>

          <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl text-primary tracking-tight font-bold mb-4 leading-tight">
            Har Rasoi Ka Asli Swad — <span className="italic font-normal text-tertiary-container block">Rajdhara Masale</span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-on-surface-variant max-w-2xl mb-8 leading-relaxed">
            Pure spices. Rich aroma. Authentic Indian taste. Sourced directly from Guntur, Salem, and Rajasthan farmers, stone-ground at low temperatures to preserve natural essential oils.
          </p>

          {/* CTA Cluster: Dual Shopping Categories */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-10 w-full sm:w-auto">
            <button
              onClick={() => {
                setActiveView('masala');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-bold text-sm px-6 sm:px-8 py-3.5 rounded-full shadow-md hover:bg-primary-dark transition-all duration-200 active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
              <span>Shop Pure Masale</span>
            </button>

            <button
              onClick={() => {
                setActiveView('grocery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 bg-secondary text-white font-bold text-sm px-6 sm:px-7 py-3.5 rounded-full hover:bg-secondary-dark transition-all duration-200 active:scale-95 shadow-md"
            >
              <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
              <span>Shop Grocery Items</span>
            </button>
          </div>

          {/* Key Purity Callouts */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-outline-variant/40 w-full">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[20px]">ac_unit</span>
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">Cold-Ground</p>
                <p className="text-xs text-on-surface-variant">Aroma retention at 28°C</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-high text-primary flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[20px]">spa</span>
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">100% Shuddha</p>
                <p className="text-xs text-on-surface-variant">No fillers or artificial colors</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center flex-shrink-0">
                <span className="material-symbols-outlined text-[20px]">verified</span>
              </div>
              <div>
                <p className="text-sm font-bold text-on-surface">Agmark Grade A</p>
                <p className="text-xs text-on-surface-variant">Lab batch certified &amp; sealed</p>
              </div>
            </div>
          </div>

        </div>

        {/* Hero Visual Showcase */}
        <div className="lg:col-span-5 relative">
          <div className="relative mx-auto rounded-3xl overflow-hidden p-2 bg-gradient-to-tr from-outline-variant/30 via-tertiary-fixed/20 to-outline-variant/10 shadow-2xl">
            <div className="relative overflow-hidden rounded-2xl" style={{ aspectRatio: '16 / 11' }}>
              <img
                className="absolute inset-0 size-full object-cover"
                src="/banners/rajdhara-spice-trio.jpg"
                alt="Rajdhara Masale turmeric, coriander and chilli powder packs"
                width={1672}
                height={941}
                fetchPriority="high"
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-outline-variant/50 bg-surface-container-lowest/90 px-4 py-3">
              <div>
                <p className="text-[10px] font-bold text-secondary uppercase tracking-wider">Signature Heritage</p>
                <p className="font-headline text-base font-bold text-primary">Rajdhara Masale</p>
              </div>
              <div className="flex items-center gap-1 text-on-tertiary-container font-bold text-xs bg-tertiary-fixed/30 px-2 py-1 rounded-md">
                <span className="material-symbols-outlined text-[16px] text-yellow-600" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span>Indian Spices</span>
              </div>
            </div>
          </div>

          {/* Floating Decorative Badge */}
          <div className="absolute -top-3 -right-3 bg-primary text-on-primary px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 border border-outline-variant/30 text-xs font-bold">
            <span className="material-symbols-outlined text-[16px]">energy_savings_leaf</span>
            <span className="uppercase tracking-wider">100% Cold-Pressed Oils</span>
          </div>
        </div>

      </div>
    </section>
  );
}
