import { useApp } from '../../context/AppContext';

export function HomeContact() {
  const { whatsappNumber, whatsappLink } = useApp();
  return (
    <section className="py-14 bg-gradient-to-r from-primary via-primary-container to-primary text-on-primary border-t border-outline-variant/20" id="whatsapp">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold mb-3">
            <span className="material-symbols-outlined text-[16px]">headset_mic</span>
            Direct Spice Master Helpline
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl font-bold mb-2">
            Prefer ordering on WhatsApp or planning for wedding &amp; catering?
          </h2>
          <p className="text-white/80 text-xs sm:text-sm">
            Chat directly with our master spice blenders for custom grain grinding, bulk restaurant sacks, or artisanal gift hampers.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 flex-shrink-0">
          {whatsappNumber && <a
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-7 py-3.5 rounded-full text-sm font-bold shadow-lg hover:bg-[#20ba59] hover:scale-105 transition-all duration-200"
            href={whatsappLink("Namaste Rajdhara Masale! I would like to place an order.")}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-[24px]">chat</span>
            <span>Chat on WhatsApp</span>
          </a>}
          {whatsappNumber && <a
            className="inline-flex items-center gap-2 border border-white/40 text-white px-6 py-3.5 rounded-full text-sm font-bold hover:bg-white/10 transition-colors"
            href={whatsappLink("Namaste! Please share the Rajdhara Masale B2B Commercial Catalog.")}
            target="_blank"
            rel="noreferrer"
          >
            <span>Request B2B Catalog</span>
          </a>}
        </div>
      </div>
    </section>
  );
}
