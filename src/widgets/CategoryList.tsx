'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Grid3x3, X, Menu } from 'lucide-react';
import { Button } from '@/shared/ui';
import { Category } from '@/entities/category';
import SelectCategoryButton from '@/features/select-category/SelectCategoryButton';

interface CategoryListProps {
  categories: Category[];
  selectedCategory: string;
}

export default function CategoryList({ categories, selectedCategory }: CategoryListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleCategorySelect = (slug: string) => {
    router.push(`/?category=${slug}`);
    setIsOpen(false);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        size='icon'
        className='md:hidden fixed bottom-6 right-6 z-30 size-14 rounded-full shadow-lg bg-black'
      >
        <Menu className='size-6' />
      </Button>

      <aside
        className={`
          fixed left-0 top-16 z-40 h-[calc(100vh-4rem)]
          w-full md:w-60 border-r bg-background
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className='flex flex-col h-full'>
          <div className='flex items-center justify-between p-4 px-6 pb-0 md:hidden'>
            <span className='font-semibold'>Menu</span>
            <Button variant='ghost' size='icon' onClick={handleClose}>
              <X className='size-5' />
            </Button>
          </div>

          <nav className='flex-1 overflow-y-auto p-4 scrollbar-custom'>
            <div>
              <div className='items-center gap-2 px-3 mb-3 hidden md:flex'>
                <Grid3x3 className='size-4 text-muted-foreground' />
                <span className='text-sm font-semibold text-muted-foreground'>Categories</span>
              </div>
              <div className='space-y-1'>
                {categories.map((category: Category) => (
                  <SelectCategoryButton
                    key={category.slug}
                    category={category}
                    selectedCategory={selectedCategory}
                    onCategorySelect={handleCategorySelect}
                    onClose={handleClose}
                  />
                ))}
              </div>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
