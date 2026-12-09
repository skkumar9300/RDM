export function HomeBenefits() {
  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-secondary font-bold text-xs uppercase tracking-widest block mb-2">
          Uncompromising Standard
        </span>
        <h2 className="font-headline text-2xl sm:text-4xl text-primary font-bold tracking-tight">
          Why Indian Homes Choose Rajdhara
        </h2>
        <p className="text-xs sm:text-base text-on-surface-variant mt-3">
          Unlike mass-manufactured powders heated at high RPMs that strip vital oils, our heritage methodology protects the soul of spice.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex flex-col items-start spice-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-primary-container/10 text-primary flex items-center justify-center mb-5 ring-1 ring-primary-container/20">
            <span className="material-symbols-outlined text-[28px]">soup_kitchen</span>
          </div>
          <h3 className="font-title text-base font-bold text-primary mb-2">100% Authentic Taste</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Time-honored heirloom spice recipes handed down generations, preserving distinct regional flavors and aroma profiles.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex flex-col items-start spice-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-secondary-container text-on-secondary-container flex items-center justify-center mb-5 ring-1 ring-secondary/20">
            <span className="material-symbols-outlined text-[28px]">agriculture</span>
          </div>
          <h3 className="font-title text-base font-bold text-primary mb-2">Direct-from-Farm Sourcing</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Procured straight from fair-trade farming cooperatives across Guntur, Salem, and Rajasthan without middlemen.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex flex-col items-start spice-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-tertiary-fixed text-tertiary flex items-center justify-center mb-5 ring-1 ring-tertiary/20">
            <span className="material-symbols-outlined text-[28px]">mode_fan</span>
          </div>
          <h3 className="font-title text-base font-bold text-primary mb-2">Cold-Processed Grinding</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Slow stone grinding at low temperatures locks in precious volatile oils, retaining intense natural taste and aroma.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant/30 flex flex-col items-start spice-card-shadow">
          <div className="w-14 h-14 rounded-2xl bg-surface-container-high text-on-surface flex items-center justify-center mb-5 ring-1 ring-outline/20">
            <span className="material-symbols-outlined text-[28px]">inventory</span>
          </div>
          <h3 className="font-title text-base font-bold text-primary mb-2">Triple-Layer Aroma-Lock</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Heavyweight resealable zip pouch protects from moisture, sunlight, and air, guaranteeing fresh fragrance till the last pinch.
          </p>
        </div>
      </div>
    </section>
  );
}
