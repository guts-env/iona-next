import { ProductCardSkeleton } from '@/widgets';
import { Skeleton } from '@/shared/ui/skeleton';

export default function ProductListSkeleton() {
  return (
    <div className='md:ml-60 p-6'>
      <div className='flex flex-col gap-4 mb-6'>
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <Skeleton className='h-10 w-10 md:hidden' />
            <Skeleton className='h-8 w-32' />
          </div>
        </div>
        <div className='flex gap-2'>
          <Skeleton className='h-10 flex-1 max-w-md' />
          <Skeleton className='h-10 w-20' />
          <Skeleton className='h-10 w-24' />
          <Skeleton className='h-10 w-24' />
        </div>
      </div>

      <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6 mt-6'>
        {Array.from({ length: 10 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
