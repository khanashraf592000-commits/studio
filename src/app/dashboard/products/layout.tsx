
'use client';

import { useState, useMemo, createContext, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { mockProducts } from '@/lib/mock-data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { ListFilter, Search } from 'lucide-react';
import type { Product } from '@/lib/types';

interface ProductFilterContextType {
    searchQuery: string;
    setSearchQuery: (query: string) => void;
    selectedFabric: string;
    setSelectedFabric: (fabric: string) => void;
    selectedSize: string;
    setSelectedSize: (size: string) => void;
    filteredProducts: Product[];
}

const ProductFilterContext = createContext<ProductFilterContextType | undefined>(undefined);

export function useProductFilters() {
    const context = useContext(ProductFilterContext);
    if (!context) {
        throw new Error('useProductFilters must be used within a ProductFilterProvider');
    }
    return context;
}


export default function ProductLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFabric, setSelectedFabric] = useState('all');
    const [selectedSize, setSelectedSize] = useState('all');

    const fabrics = ['all', ...new Set(mockProducts.map(p => p.fabric))];
    const sizes = ['all', ...new Set(mockProducts.map(p => p.size))];

    const filteredProducts = useMemo(() => {
        return mockProducts.filter(product => {
        const matchesSearch = product.styleNumber.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesFabric = selectedFabric !== 'all' ? product.fabric === selectedFabric : true;
        const matchesSize = selectedSize !== 'all' ? product.size === selectedSize : true;
        return matchesSearch && matchesFabric && matchesSize;
        });
    }, [searchQuery, selectedFabric, selectedSize]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        // When searching, navigate to the products page to show results
        router.push('/dashboard/products');
    }
    
    const handleFilterChange = (value: string, filterSetter: (val: string) => void) => {
        filterSetter(value);
        router.push('/dashboard/products');
    }

    const value = {
        searchQuery,
        setSearchQuery,
        selectedFabric,
        setSelectedFabric,
        selectedSize,
        setSelectedSize,
        filteredProducts
    }

    return (
        <ProductFilterContext.Provider value={value}>
            <div className="container mx-auto py-8">
                <header className="mb-8">
                <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">
                    Our Collection
                </h1>
                <p className="text-muted-foreground mt-2 uppercase">
                    Explore our latest designs and finest fabrics.
                </p>
                </header>
                
                <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-4 mb-8">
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
                        <Select onValueChange={(v) => handleFilterChange(v, setSelectedFabric)} value={selectedFabric}>
                            <SelectTrigger className="uppercase">
                            <SelectValue placeholder="Fabric Type" />
                            </SelectTrigger>
                            <SelectContent>
                            {fabrics.map(fabric => (
                                <SelectItem key={fabric} value={fabric} className="uppercase">{fabric === 'all' ? 'All Fabrics' : fabric}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        </div>
                        <div className="w-full md:w-32">
                        <Select onValueChange={(v) => handleFilterChange(v, setSelectedSize)} value={selectedSize}>
                            <SelectTrigger className="uppercase">
                            <SelectValue placeholder="Size" />
                            </SelectTrigger>
                            <SelectContent>
                            {sizes.map(size => (
                                <SelectItem key={size} value={size} className="uppercase">{size === 'all' ? 'All sizes' : size}</SelectItem>
                            ))}
                            </SelectContent>
                        </Select>
                        </div>
                    </div>
                </form>

                {children}
            </div>
        </ProductFilterContext.Provider>
    );
}
