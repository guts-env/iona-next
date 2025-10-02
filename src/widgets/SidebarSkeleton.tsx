import { Skeleton } from '@/shared/ui/skeleton';

export default function SidebarSkeleton() {
  return (
    <div className='hidden md:block fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-60 border-r bg-background p-4'>
      <div className='space-y-2'>
        {Array.from({ length: 20 }).map((_, i) => (
          <Skeleton key={i} className='h-10 w-full rounded-md' />
        ))}
      </div>
    </div>
  );
}
