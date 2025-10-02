'use client';

import { useParams } from 'next/navigation';
import ProductDetail from '@/widgets/ProductDetail';

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;

  return <ProductDetail productId={productId} />;
}
