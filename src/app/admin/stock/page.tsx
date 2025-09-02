
'use client';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, Upload } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from '@/components/ui/select';
import { mockProducts } from '@/lib/mock-data';
import Image from 'next/image';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import type { Product } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function StockManagementPage() {
    const { toast } = useToast();
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const [fabrics, setFabrics] = useState([...new Set(mockProducts.map(p => p.fabric))]);
    const [sizes, setSizes] = useState([...new Set(mockProducts.map(p => p.size).sort())]);
    const [types, setTypes] = useState([...new Set(mockProducts.map(p => p.type))]);
    
    const [newFabric, setNewFabric] = useState('');
    const [newSize, setNewSize] = useState('');
    const [newType, setNewType] = useState('');

    const [styleNo, setStyleNo] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [piecesPerPack, setPiecesPerPack] = useState('');
    const [selectedFabric, setSelectedFabric] = useState('');
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);


    const handleAddCategory = (category: 'fabric' | 'size' | 'type') => {
        if (category === 'fabric' && newFabric && !fabrics.includes(newFabric)) {
            setFabrics([...fabrics, newFabric].sort());
            setNewFabric('');
        }
        if (category === 'size' && newSize && !sizes.includes(newSize)) {
            setSizes([...sizes, newSize].sort());
            setNewSize('');
        }
        if (category === 'type' && newType && !types.includes(newType)) {
            setTypes([...types, newType].sort());
            setNewType('');
        }
    }

    const clearFields = () => {
        setStyleNo('');
        setPrice('');
        setStock('');
        setPiecesPerPack('');
        setSelectedFabric('');
        setSelectedSize('');
        setSelectedType('');
        setImageFile(null);
        const fileInput = document.getElementById('image') as HTMLInputElement;
        if(fileInput) fileInput.value = '';
    }

    const handleAddProduct = () => {
        if(styleNo && price && stock && selectedFabric && selectedSize && selectedType && piecesPerPack) {
            const newProduct: Product = {
                id: (products.length + 1).toString(),
                styleNumber: styleNo,
                price: Number(price),
                stock: Number(stock),
                piecesPerPack: Number(piecesPerPack),
                fabric: selectedFabric,
                size: selectedSize as any,
                type: selectedType,
                imageUrl: imageFile ? URL.createObjectURL(imageFile) : 'https://picsum.photos/400/500',
                category: 'Uncategorized'
            };
            setProducts([newProduct, ...products]);
            clearFields();
            toast({
                title: 'Product Added',
                description: `${newProduct.styleNumber} has been added to the stock.`,
            });
        } else {
            toast({
                title: 'Missing Fields',
                description: 'Please fill out all product details.',
                variant: 'destructive'
            })
        }
    }

    const handleDeleteProduct = (productId: string) => {
        const productToDelete = products.find(p => p.id === productId);
        if (productToDelete) {
            setProducts(products.filter(p => p.id !== productId));
            toast({
                title: 'Product Deleted',
                description: `${productToDelete.styleNumber} has been removed from stock.`,
                variant: 'destructive',
            });
        }
    }

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="uppercase">Category Management</CardTitle>
          <CardDescription className="uppercase">
            Add or remove categories for organizing products.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className='flex items-end gap-4'>
                <div className='flex-1 space-y-2'>
                    <Label className="uppercase">Fabrics</Label>
                    <div className='flex items-center gap-2'>
                        <Input value={newFabric} onChange={e => setNewFabric(e.target.value)} placeholder="Add new fabric type..."/>
                        <Button size="icon" variant="outline" onClick={() => handleAddCategory('fabric')}><PlusCircle className="h-4 w-4"/></Button>
                    </div>
                </div>
                <div className='flex-1 space-y-2'>
                    <Label className="uppercase">Sizes</Label>
                    <div className='flex items-center gap-2'>
                        <Input value={newSize} onChange={e => setNewSize(e.target.value)} placeholder="Add new size..."/>
                        <Button size="icon" variant="outline" onClick={() => handleAddCategory('size')}><PlusCircle className="h-4 w-4"/></Button>
                    </div>
                </div>
                <div className='flex-1 space-y-2'>
                    <Label className="uppercase">Types</Label>
                    <div className='flex items-center gap-2'>
                        <Input value={newType} onChange={e => setNewType(e.target.value)} placeholder="Add new product type..."/>
                        <Button size="icon" variant="outline" onClick={() => handleAddCategory('type')}><PlusCircle className="h-4 w-4"/></Button>
                    </div>
                </div>
            </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="uppercase">Add/Delete Stock</CardTitle>
          <CardDescription className="uppercase">
            Add new products to your inventory or remove existing ones.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="style-no" className="uppercase">Style No.</Label>
                    <Input id="style-no" placeholder="e.g. KT-009" value={styleNo} onChange={e => setStyleNo(e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="price" className="uppercase">Price (₹)</Label>
                    <Input id="price" type="number" placeholder="e.g. 1599" value={price} onChange={e => setPrice(e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="stock-qty" className="uppercase">Available Stock</Label>
                    <Input id="stock-qty" type="number" placeholder="e.g. 50" value={stock} onChange={e => setStock(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="pieces-per-pack" className="uppercase">Total Pcs in Pack</Label>
                    <Input id="pieces-per-pack" type="number" placeholder="e.g. 4" value={piecesPerPack} onChange={e => setPiecesPerPack(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="fabric" className="uppercase">Fabric</Label>
                    <Select value={selectedFabric} onValueChange={setSelectedFabric}>
                        <SelectTrigger id="fabric"><SelectValue placeholder="Select fabric" /></SelectTrigger>
                        <SelectContent>
                            {fabrics.map(f => <SelectItem key={f} value={f} className="uppercase">{f}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="size" className="uppercase">Size</Label>
                    <Select value={selectedSize} onValueChange={setSelectedSize}>
                        <SelectTrigger id="size"><SelectValue placeholder="Select size" /></SelectTrigger>
                        <SelectContent>
                             {sizes.map(s => <SelectItem key={s} value={s} className="uppercase">{s}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="type" className="uppercase">Type</Label>
                    <Select value={selectedType} onValueChange={setSelectedType}>
                        <SelectTrigger id="type"><SelectValue placeholder="Select type" /></SelectTrigger>
                        <SelectContent>
                             {types.map(t => <SelectItem key={t} value={t} className="uppercase">{t}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2 col-span-1 md:col-span-2 lg:col-span-4">
                    <Label className="uppercase">Product Image</Label>
                    <div className="flex items-center gap-4">
                        <Label htmlFor="image" className={cn(
                            "flex items-center gap-2 cursor-pointer",
                            "h-10 px-4 py-2",
                            "border border-input bg-background",
                            "hover:bg-accent hover:text-accent-foreground",
                            "rounded-md text-sm font-medium uppercase",
                        )}>
                            <Upload className="h-4 w-4" />
                            <span>Choose Image</span>
                        </Label>
                         <Input id="image" type="file" className="hidden" onChange={e => setImageFile(e.target.files?.[0] || null)} />
                         {imageFile && <span className="text-sm text-muted-foreground">{imageFile.name}</span>}
                    </div>
                </div>
            </div>
            <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={clearFields} className="uppercase">Clear Fields</Button>
                <Button onClick={handleAddProduct} className="uppercase">Add Product</Button>
            </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="uppercase">Stock Details</CardTitle>
          <CardDescription className="uppercase">
            View all available stock.
          </CardDescription>
        </CardHeader>
        <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only uppercase">Image</span>
              </TableHead>
              <TableHead className="uppercase">Style No.</TableHead>
              <TableHead className="uppercase">Type</TableHead>
              <TableHead className="uppercase">Pcs/Pack</TableHead>
              <TableHead className="hidden md:table-cell uppercase">Fabric</TableHead>
              <TableHead className="uppercase">Price</TableHead>
              <TableHead className="uppercase">Stock</TableHead>
              <TableHead>
                <span className="sr-only uppercase">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="hidden sm:table-cell">
                  <Image
                    alt="Product image"
                    className="aspect-square rounded-md object-cover"
                    height="64"
                    src={product.imageUrl}
                    width="64"
                    data-ai-hint="fabric clothing"
                  />
                </TableCell>
                <TableCell className="font-medium">{product.styleNumber}</TableCell>
                <TableCell>{product.type}</TableCell>
                <TableCell>{product.piecesPerPack}</TableCell>
                <TableCell className="hidden md:table-cell">{product.fabric}</TableCell>
                <TableCell>₹{product.price.toLocaleString()}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" onClick={() => handleDeleteProduct(product.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        </CardContent>
      </Card>
    </div>
  );
}
