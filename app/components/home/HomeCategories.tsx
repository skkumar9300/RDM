import { useApp } from '../../context/AppContext';

export function HomeCategories() {
  const { categories, catalogLoading, navigateToCategory } = useApp();
  return (
    <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="categories">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="font-headline text-3xl sm:text-4xl text-primary font-bold tracking-tight mb-3">
          Shop by Category
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map(category => (
          <div key={category.id} className="group relative rounded-2xl overflow-hidden bg-surface-container-lowest border border-outline-variant/30 p-6 flex flex-col justify-between spice-card-shadow">
            <div className="relative h-60 -mx-6 -mt-6 mb-6 overflow-hidden bg-surface-container">
              {category.image ? <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={category.image} alt="" loading="lazy" /> :
                <span aria-hidden="true" className="material-symbols-outlined grid h-full place-items-center text-5xl text-primary">category</span>}
              <span className="absolute top-4 left-4 rounded-full bg-surface-container-lowest/90 px-3 py-1 text-xs font-bold text-primary shadow-xs">{category.productType === "masala" ? "Masala" : "Grocery"}</span>
            </div>
            <div className="flex-1">
              <h3 className="mb-2 font-headline text-xl font-bold text-primary">{category.name}</h3>
              {category.description && <p className="mb-6 text-xs text-on-surface-variant sm:text-sm">{category.description}</p>}
            </div>
            <button onClick={() => navigateToCategory(category.name)} className="w-full py-2.5 px-4 rounded-full border border-primary text-primary font-bold text-xs flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-on-primary transition-colors">
              Explore category <span className="material-symbols-outlined text-[18px]">north_east</span>
            </button>
          </div>
        ))}
        {!categories.length && <p className="col-span-full text-center text-sm text-on-surface-variant">{catalogLoading ? "Loading categories…" : "No categories available yet."}</p>}
      </div>
    </section>
  );
}
