import { useApp } from '../../context/AppContext';

export function CollectionIntro() {
  const { selectedCategory, setSelectedCategory, setActiveView } = useApp();
  return (
    <>
      <nav aria-label="Breadcrumb" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <ol className="flex items-center space-x-2 text-xs sm:text-sm text-on-surface-variant">
          <li>
            <button
              onClick={() => setActiveView('home')}
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">home</span>
              Home
            </button>
          </li>
          <li><span className="text-outline-variant">/</span></li>
          <li>
            <button
              onClick={() => setSelectedCategory('All Spices')}
              className="hover:text-primary transition-colors"
            >
              Shop catalog
            </button>
          </li>
          <li><span className="text-outline-variant">/</span></li>
          <li aria-current="page" className="text-primary font-bold">
            {selectedCategory === 'All Spices' ? 'All products' : selectedCategory}
          </li>
        </ol>
      </nav>

      {/* Editorial Page Header */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8">
        <div className="border-b border-outline-variant/30 pb-6">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-headline font-bold text-primary tracking-tight">
            {selectedCategory === 'All Spices' ? 'Shop catalog' : selectedCategory}
          </h1>
        </div>
      </section>
    </>
  );
}
