
'use client';

import { ProductCard } from '@/app/dashboard/components/product-card';
import { useProductFilters } from './layout';

export default function ProductBrowsingPage() {
  const { filteredProducts } = useProductFilters();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
