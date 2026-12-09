export function HomeHeritage() {
  return (
    <section className="py-16 md:py-24 bg-surface-container-low border-y border-outline-variant/30 relative overflow-hidden" id="heritage">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-6 relative">
          <div className="rounded-3xl overflow-hidden border border-outline-variant/50 shadow-xl relative aspect-[4/3]">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAU-KRt4E_xNUbWOEyi2QSkSyHaClY44wMBh1LS-yh2sylnyDvw3dPaUGQqdnfoRWxwRTXkYSFSK5mlme8_wnejT1NZlbmfVhOwYg250uWOe1O2T0V_lF8f82R3es7_efwHT20z2l0GOT9sY4mYFaZVEwtjSO8QSlqqiXlEqWX0G8pZKy_duiBMYOzUI4oErVqemTAO8I_DjvT8Dv1nD16WEOfbb-GvBbXG6zQWWqQZh_CRihsngI2u"
              alt="Elderly Rajasthani spice elder examining whole dried red chillies under the sun"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
          </div>

          <div className="absolute -bottom-6 -right-2 md:right-8 bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/40 shadow-xl max-w-xs">
            <p className="font-headline text-xl font-bold text-primary mb-0.5">3 Decades</p>
            <p className="text-xs text-on-surface-variant">
              Of ancestral craftsmanship and unadulterated dedication to pure spice integrity.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col items-start">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-highest text-primary text-xs font-bold mb-4">
            <span>The Rajdhara Legacy</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-4xl text-primary font-bold tracking-tight mb-6">
            Rooted in Tradition, Crafted for the Modern Kitchen
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant mb-4 leading-relaxed">
            What began in 1994 as a modest family store grinding indigenous spices for royal wedding banquets in Rajasthan has grown into a trusted pantry staple for conscious gourmets across the nation.
          </p>
          <p className="text-xs sm:text-sm text-on-surface-variant mb-6 leading-relaxed">
            We reject chemicals, synthetic coloring agents, and starch fillers. Every pouch that leaves our facility undergoes rigorous lab testing to verify natural volatile oil concentrations and Agmark Grade-A conformity.
          </p>
          <div className="flex items-center gap-6 pt-4 border-t border-outline-variant/30">
            <div>
              <p className="font-title text-base font-bold text-primary">Agmark Certified</p>
              <p className="text-[12px] text-on-surface-variant">Govt. of India Quality Standard</p>
            </div>
            <div className="h-8 w-px bg-outline-variant/40"></div>
            <div>
              <p className="font-title text-base font-bold text-primary">100% Traceable</p>
              <p className="text-[12px] text-on-surface-variant">Direct Mandi &amp; Farm Roots</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
