import { Card, CardContent } from '@/shared/ui';
import { Skeleton } from '@/shared/ui/skeleton';

export default function ProductCardSkeleton() {
  return (
    <Card className='overflow-hidden py-0 rounded-lg gap-2'>
      <Skeleton className='aspect-square w-full' />

      <CardContent className='flex flex-col gap-1 pb-4'>
        <Skeleton className='h-8 w-7/8' />
        <Skeleton className='h-4 w-1/2' />
        <Skeleton className='h-6 w-24' />
        <Skeleton className='h-4 w-24' />
      </CardContent>
    </Card>
  );
}
