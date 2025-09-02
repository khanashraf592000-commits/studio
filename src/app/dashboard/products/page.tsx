import { mockProducts } from '@/lib/mock-data';
import { ProductCard } from '@/app/dashboard/components/product-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ListFilter } from 'lucide-react';
import Link from 'next/link';

export default function ProductBrowsingPage() {
  const fabrics = [...new Set(mockProducts.map(p => p.fabric))];
  const sizes = [...new Set(mockProducts.map(p => p.size))];

  return (
    <div className="container mx-auto py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">
          Our Collection
        </h1>
        <p className="text-muted-foreground mt-2 uppercase">
          Explore our latest designs and finest fabrics.
        </p>
      </header>
      
      <div className="flex items-center gap-4 mb-8">
        <ListFilter className="w-5 h-5 text-muted-foreground" />
        <span className="font-medium text-sm uppercase">Sort by:</span>
        <div className="w-48">
          <Select>
            <SelectTrigger className="uppercase">
              <SelectValue placeholder="Fabric Type" />
            </SelectTrigger>
            <SelectContent>
              {fabrics.map(fabric => (
                <SelectItem key={fabric} value={fabric} className="uppercase">{fabric}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-32">
          <Select>
            <SelectTrigger className="uppercase">
              <SelectValue placeholder="Size" />
            </SelectTrigger>
            <SelectContent>
              {sizes.map(size => (
                <SelectItem key={size} value={size} className="uppercase">{size}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {mockProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
