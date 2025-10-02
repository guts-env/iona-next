'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';
import { Input } from '@/shared/ui/input';
import { Button } from '@/shared/ui';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog';

export default function ProductFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(searchParams.get('search') || '');
  const [sortValue, setSortValue] = useState(searchParams.get('sort') || 'title');
  const [minPriceValue, setMinPriceValue] = useState(searchParams.get('minPrice') || '');
  const [maxPriceValue, setMaxPriceValue] = useState(searchParams.get('maxPrice') || '');

  const currentSort = searchParams.get('sort') || 'title';
  const currentMinPrice = searchParams.get('minPrice') || '';
  const currentMaxPrice = searchParams.get('maxPrice') || '';
  const currentCategory = searchParams.get('category') || 'all';
  const currentSearch = searchParams.get('search') || '';

  const updateParams = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });

    router.push(`/?${params.toString()}`);
  };


  const handlePriceFilter = () => {
    updateParams({ minPrice: minPriceValue, maxPrice: maxPriceValue, sort: sortValue });
    setDialogOpen(false);
  };

  const handleResetFilters = () => {
    setSortValue('title');
    setMinPriceValue('');
    setMaxPriceValue('');
    updateParams({ minPrice: '', maxPrice: '', sort: 'title' });
    setDialogOpen(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ search: searchValue });
  };

  const clearFilters = () => {
    setSearchValue('');
    router.push(`/?category=${currentCategory}`);
  };

  const activeFilterCount =
    (currentMinPrice ? 1 : 0) + (currentMaxPrice ? 1 : 0) + (currentSort !== 'title' ? 1 : 0);

  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center justify-between'>
        <h2 className='text-2xl font-bold'>Products</h2>
        <div className='flex items-center gap-2'>
          {currentSearch && (
            <Button variant='ghost' size='sm' onClick={clearFilters}>
              <X className='size-4' />
              Clear
            </Button>
          )}
        </div>
      </div>

      <div className='flex gap-2'>
        <form onSubmit={handleSearch} className='flex-1 max-w-md flex gap-2'>
          <div className='relative flex-1'>
            <Search className='absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground' />
            <Input
              type='search'
              placeholder='Search products...'
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className='pl-10'
            />
          </div>
          <Button type='submit'>Search</Button>
        </form>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button variant='outline' className='relative'>
              <SlidersHorizontal className='size-4' />
              <span className='hidden md:inline ml-2'>Filters</span>
              {activeFilterCount > 0 && (
                <>
                  <span className='ml-2 flex items-center justify-center size-5 rounded-full bg-primary text-primary-foreground text-xs font-medium'>
                    {activeFilterCount}
                  </span>
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      handleResetFilters();
                    }}
                    className='ml-1 hover:bg-muted rounded-sm p-0.5 transition-colors cursor-pointer'
                    aria-label='Clear filters'
                    role='button'
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.stopPropagation();
                        e.preventDefault();
                        handleResetFilters();
                      }
                    }}
                  >
                    <X className='size-3.5' />
                  </span>
                </>
              )}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader className='items-start'>
              <DialogTitle>Filter Products</DialogTitle>
              <DialogDescription>Refine your product search with filters</DialogDescription>
            </DialogHeader>
            <div className='space-y-4 py-4'>
              <div className='space-y-2'>
                <label className='text-sm font-medium'>Sort By</label>
                <Select value={sortValue} onValueChange={setSortValue}>
                  <SelectTrigger id='sortBy'>
                    <SelectValue placeholder='Sort by' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='title'>Name (A-Z)</SelectItem>
                    <SelectItem value='price'>Price (Low to High)</SelectItem>
                    <SelectItem value='-price'>Price (High to Low)</SelectItem>
                    <SelectItem value='rating'>Rating (High to Low)</SelectItem>
                    <SelectItem value='-rating'>Rating (Low to High)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className='space-y-2'>
                <label className='text-sm font-medium'>Price Range</label>
                <div className='flex gap-2'>
                  <div className='flex-1'>
                    <Input
                      id='minPrice'
                      type='number'
                      placeholder='Min ($)'
                      value={minPriceValue}
                      onChange={(e) => setMinPriceValue(e.target.value)}
                    />
                  </div>
                  <div className='flex-1'>
                    <Input
                      id='maxPrice'
                      type='number'
                      placeholder='Max ($)'
                      value={maxPriceValue}
                      onChange={(e) => setMaxPriceValue(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className='flex gap-2 pt-2'>
                <Button onClick={handleResetFilters} variant='outline' className='flex-1'>
                  Reset
                </Button>
                <Button onClick={handlePriceFilter} className='flex-1'>
                  Apply Filters
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
