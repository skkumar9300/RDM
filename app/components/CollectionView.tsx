import { CollectionIntro } from './collection/CollectionIntro';
import { CollectionFilters } from './collection/CollectionFilters';
import { CollectionResults } from './collection/CollectionResults';
import { CollectionAssurance } from './collection/CollectionAssurance';
import { useCollectionFilters } from './collection/useCollectionFilters';

export function CollectionView() {
  const filters = useCollectionFilters();

  return (
    <div className="w-full">
      <CollectionIntro />
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          <CollectionFilters filters={filters} />
          <CollectionResults filters={filters} />
        </div>
      </main>
      <CollectionAssurance />
    </div>
  );
}
