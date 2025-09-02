
'use client';

import { useState, useMemo } from 'react';
import { mockProducts } from '@/lib/mock-data';
import { ProductCard } from '@/app/dashboard/components/product-card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { ListFilter, Search } from 'lucide-react';
import Link from 'next/link';

export default function ProductBrowsingPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFabric, setSelectedFabric] = useState('all');
  const [selectedSize, setSelectedSize] = useState('all');

  const fabrics = [...new Set(mockProducts.map(p => p.fabric))];
  const sizes = [...new Set(mockProducts.map(p => p.size))];

  const filteredProducts = useMemo(() => {
    return mockProducts.filter(product => {
      const matchesSearch = product.styleNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFabric = selectedFabric !== 'all' ? product.fabric === selectedFabric : true;
      const matchesSize = selectedSize !== 'all' ? product.size === selectedSize : true;
      return matchesSearch && matchesFabric && matchesSize;
    });
  }, [searchQuery, selectedFabric, selectedSize]);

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
      
      <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
        <div className="relative w-full md:w-auto md:flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
                placeholder="Search by Style No..."
                className="pl-9 w-full md:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
            <ListFilter className="w-5 h-5 text-muted-foreground" />
            <div className="w-full md:w-48">
            <Select onValueChange={setSelectedFabric} defaultValue="all">
                <SelectTrigger className="uppercase">
                <SelectValue placeholder="Fabric Type" />
                </SelectTrigger>
                <SelectContent>
                <SelectItem value="all" className="uppercase">All Fabrics</SelectItem>
                {fabrics.map(fabric => (
                    <SelectItem key={fabric} value={fabric} className="uppercase">{fabric}</SelectItem>
                ))}
                </SelectContent>
            </Select>
            </div>
            <div className="w-full md:w-32">
            <Select onValueChange={setSelectedSize} defaultValue="all">
                <SelectTrigger className="uppercase">
                <SelectValue placeholder="Size" />
                </SelectTrigger>
                <SelectContent>
                 <SelectItem value="all" className="uppercase">All Sizes</SelectItem>
                {sizes.map(size => (
                    <SelectItem key={size} value={size} className="uppercase">{size}</SelectItem>
                ))}
                </SelectContent>
            </Select>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
