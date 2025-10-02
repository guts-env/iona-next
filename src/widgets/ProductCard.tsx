'use client';

import { Star } from 'lucide-react';
import { Card, CardContent } from '@/shared/ui';
import { Product } from '@/entities/product';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  const handleCardClick = () => {
    router.push(`/products/${product.id}`);
  };

  return (
    <Card
      className='overflow-hidden hover:shadow-lg transition-shadow py-0 rounded-lg gap-2 cursor-pointer'
      onClick={handleCardClick}
    >
      <div className='relative aspect-square overflow-hidden bg-muted'>
        <Image src={product.thumbnail} alt={product.title} fill className='object-cover' />
        {product.discountPercentage > 0 && (
          <div className='absolute top-2 right-2 bg-destructive text-white text-xs font-bold px-2 py-1 rounded'>
            -{product.discountPercentage.toFixed(0)}%
          </div>
        )}
        {product.stock < 10 && product.stock > 0 && (
          <div className='absolute top-2 left-2 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded'>
            Only {product.stock} left
          </div>
        )}
      </div>

      <CardContent className='gap-2 mt-2'>
        <div className='flex items-start justify-between gap-2'>
          <h3 className='font-semibold flex-1 truncate' title={product.title}>
            {product.title}
          </h3>
        </div>

        <div className='flex items-center gap-1'>
          <Star className='size-4 fill-yellow-400 text-yellow-400' />
          <span className='text-sm font-medium'>{product.rating.toFixed(1)}</span>
          <span className='text-xs text-muted-foreground'>({product.reviews?.length || 0} reviews)</span>
        </div>

        <div className='flex flex-col items-start pb-4'>
          <span className='text-2xl font-bold'>${discountedPrice.toFixed(2)}</span>
          {product.discountPercentage > 0 && (
            <span className='text-sm text-muted-foreground line-through'>
              ${Intl.NumberFormat('en-US').format(product.price)}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
