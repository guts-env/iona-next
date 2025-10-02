'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Star, Truck, Shield, Package } from 'lucide-react';
import Image from 'next/image';
import { Product } from '@/entities/product';
import { apiClient } from '@/shared/api';
import { Button, Card, CardContent } from '@/shared/ui';
import { Skeleton } from '@/shared/ui/skeleton';

interface ProductDetailProps {
  productId: string;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await apiClient.get<Product>(`/products/${productId}`);
        setProduct(response.data);
      } catch (error) {
        console.error('Failed to fetch product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <Skeleton className='h-10 w-32 mb-8' />
        <div className='grid md:grid-cols-2 gap-8'>
          <div className='space-y-4'>
            <Skeleton className='aspect-square w-full rounded-lg' />
            <div className='grid grid-cols-4 gap-2'>
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className='aspect-square rounded-md' />
              ))}
            </div>
          </div>
          <div className='space-y-6'>
            <Skeleton className='h-10 w-3/4' />
            <Skeleton className='h-6 w-1/4' />
            <Skeleton className='h-12 w-1/3' />
            <Skeleton className='h-32 w-full' />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className='flex flex-col items-center justify-center min-h-screen gap-4'>
        <p className='text-muted-foreground'>Product not found</p>
        <Button onClick={() => router.push('/')}>Go Back Home</Button>
      </div>
    );
  }

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <div className='min-h-screen bg-background'>
      <div className='container mx-auto px-4 py-8'>
        <Button variant='ghost' onClick={() => router.back()} className='mb-8'>
          <ArrowLeft className='size-4' />
          Back
        </Button>

        <div className='grid md:grid-cols-2 gap-8 lg:gap-12'>
          {/* Image Gallery */}
          <div className='space-y-4'>
            <div className='relative aspect-square overflow-hidden rounded-lg bg-muted'>
              <Image
                src={product.images[selectedImage] || product.thumbnail}
                alt={product.title}
                fill
                className='object-cover'
                priority
              />
              {product.discountPercentage > 0 && (
                <div className='absolute top-4 right-4 bg-destructive text-white text-sm font-bold px-3 py-1.5 rounded'>
                  -{product.discountPercentage.toFixed(0)}% OFF
                </div>
              )}
            </div>

            <div className='grid grid-cols-4 gap-2'>
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-md border-2 transition-all ${
                    selectedImage === index ? 'border-primary' : 'border-transparent hover:border-muted-foreground/20'
                  }`}
                >
                  <Image src={image} alt={`${product.title} ${index + 1}`} fill className='object-cover' />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className='space-y-6'>
            <div>
              <h1 className='text-3xl font-bold mb-2'>{product.title}</h1>
              <p className='text-muted-foreground text-sm mb-4'>
                Brand: <span className='font-medium text-foreground'>{product.brand}</span> | SKU: {product.sku}
              </p>

              <div className='flex items-center gap-2 mb-6'>
                <div className='flex items-center gap-1'>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`size-5 ${
                        i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted'
                      }`}
                    />
                  ))}
                </div>
                <span className='text-sm font-medium'>{product.rating.toFixed(1)}</span>
                <span className='text-sm text-muted-foreground'>({product.reviews?.length || 0} reviews)</span>
              </div>

              <div className='flex flex-col md:flex-row md:items-baseline gap-2 md:gap-3 mb-6'>
                <span className='text-4xl font-bold'>${discountedPrice.toFixed(2)}</span>
                {product.discountPercentage > 0 && (
                  <span className='text-xl text-muted-foreground line-through'>${product.price.toFixed(2)}</span>
                )}
              </div>

              <p className='text-muted-foreground leading-relaxed mb-6'>{product.description}</p>

              <div className='space-y-3 mb-6'>
                <div className='flex items-center gap-2 text-sm'>
                  <Package className='size-5 text-muted-foreground' />
                  <span>
                    Stock: <span className='font-medium'>{product.stock} units available</span>
                  </span>
                </div>
                <div className='flex items-center gap-2 text-sm'>
                  <Truck className='size-5 text-muted-foreground' />
                  <span>{product.shippingInformation}</span>
                </div>
                <div className='flex items-center gap-2 text-sm'>
                  <Shield className='size-5 text-muted-foreground' />
                  <span>{product.warrantyInformation}</span>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <Card>
              <CardContent className='space-y-2 text-sm'>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Category</span>
                  <span className='font-medium capitalize'>{product.category}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Availability</span>
                  <span className='font-medium'>{product.availabilityStatus}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Return Policy</span>
                  <span className='font-medium'>{product.returnPolicy}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-muted-foreground'>Min. Order</span>
                  <span className='font-medium'>{product.minimumOrderQuantity} units</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews && product.reviews.length > 0 && (
          <div className='mt-12'>
            <h2 className='text-2xl font-bold mb-6'>Customer Reviews</h2>
            <div className='grid gap-4'>
              {product.reviews.map((review, index) => (
                <Card key={index}>
                  <CardContent>
                    <div className='flex items-start justify-between mb-2'>
                      <div>
                        <p className='font-semibold'>{review.reviewerName}</p>
                        <p className='text-xs text-muted-foreground'>{new Date(review.date).toLocaleDateString()}</p>
                      </div>
                      <div className='flex items-center gap-1'>
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`size-4 ${
                              i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className='text-sm text-muted-foreground'>{review.comment}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
