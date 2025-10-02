import { Suspense } from 'react';
import { ProductList, ProductListSkeleton, Sidebar, SidebarSkeleton } from '@/widgets';

interface HomeProps {
  searchParams: { category?: string; search?: string; sort?: string; minPrice?: string; maxPrice?: string };
}

export default function Home({ searchParams }: HomeProps) {
  const category = searchParams.category || 'all';
  const searchQuery = searchParams.search || '';
  const sortBy = searchParams.sort || 'title';
  const minPrice = searchParams.minPrice || '';
  const maxPrice = searchParams.maxPrice || '';

  const filterKey = `${category}-${searchQuery}-${sortBy}-${minPrice}-${maxPrice}`;

  return (
    <div className='min-h-screen bg-background'>
      <Suspense fallback={<SidebarSkeleton />}>
        <Sidebar selectedCategory={category} />
      </Suspense>
      <Suspense key={filterKey} fallback={<ProductListSkeleton />}>
        <ProductList
          category={category}
          searchQuery={searchQuery}
          sortBy={sortBy}
          minPrice={minPrice}
          maxPrice={maxPrice}
        />
      </Suspense>
    </div>
  );
}
