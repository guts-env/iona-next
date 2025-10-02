import { Product, getProducts, getProductsByCategory, searchProducts } from '@/entities/product';
import { ProductCard } from '@/widgets';
import { ProductFilters } from '@/features/filter-products';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ProductListProps {
  category?: string;
  searchQuery?: string;
  sortBy?: string;
  minPrice?: string;
  maxPrice?: string;
}

export default async function ProductList({
  category,
  searchQuery,
  sortBy = 'title',
  minPrice,
  maxPrice,
}: ProductListProps) {
  let products: Product[] = [];

  try {
    let response;

    if (searchQuery && searchQuery.trim()) {
      response = await searchProducts(searchQuery);
    } else if (category && category !== 'all') {
      response = await getProductsByCategory(category);
    } else {
      const params: Record<string, string> = {
        limit: '20',
        sortBy: sortBy.startsWith('-') ? sortBy.substring(1) : sortBy,
        order: sortBy.startsWith('-') ? 'desc' : 'asc',
      };
      response = await getProducts(params);
    }

    products = response.data.products || [];

    if (minPrice || maxPrice) {
      products = products.filter((product) => {
        const price = product.price;
        const min = minPrice ? parseFloat(minPrice) : 0;
        const max = maxPrice ? parseFloat(maxPrice) : Infinity;
        return price >= min && price <= max;
      });
    }

    if (sortBy === 'rating' || sortBy === '-rating') {
      products.sort((a, b) => {
        return sortBy === 'rating' ? b.rating - a.rating : a.rating - b.rating;
      });
    } else if (sortBy === 'price' || sortBy === '-price') {
      products.sort((a, b) => {
        return sortBy === 'price' ? a.price - b.price : b.price - a.price;
      });
    }
  } catch (err) {
    console.error('Failed to load products:', err);
  }

  return (
    <div className='md:ml-60 p-6'>
      <ProductFilters />

      {products.length === 0 ? (
        <div className='flex items-center justify-center min-h-[400px]'>
          <p className='text-muted-foreground'>No products found</p>
        </div>
      ) : (
        <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 mt-6 w-full'>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
