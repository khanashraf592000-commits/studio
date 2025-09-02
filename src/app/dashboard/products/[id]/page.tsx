
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { mockProducts } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Plus, Minus, ShoppingCart, Package2, ArrowLeft, ArrowRight } from 'lucide-react';
import { useState, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/hooks/use-cart';

export default function ProductDetailPage() {
  const { toast } = useToast();
  const { addToCart } = useCart();
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  
  const { product, productIndex } = useMemo(() => {
    const index = mockProducts.findIndex((p) => p.id === id);
    return { product: mockProducts[index], productIndex: index };
  }, [id]);
  
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    notFound();
  }

  const previousProduct = productIndex > 0 ? mockProducts[productIndex - 1] : null;
  const nextProduct = productIndex < mockProducts.length - 1 ? mockProducts[productIndex + 1] : null;

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
        title: "ITEM ADDED TO ORDER",
        description: `${quantity} x ${product.type} (${product.styleNumber}) has been added.`,
    })
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-4">
        <Button variant="outline" asChild>
            <Link href="/dashboard/products">
                <ArrowLeft className="mr-2 h-4 w-4" />
                BACK TO PRODUCTS
            </Link>
        </Button>
        <div className="flex gap-2">
            {previousProduct ? (
                 <Button variant="outline" asChild>
                    <Link href={`/dashboard/products/${previousProduct.id}`}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        PREVIOUS
                    </Link>
                </Button>
            ) : <div className="w-32"></div>}
           {nextProduct && (
             <Button variant="outline" asChild>
                <Link href={`/dashboard/products/${nextProduct.id}`}>
                    NEXT
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
           )}
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-[4/5] relative overflow-hidden rounded-lg shadow-lg">
          <Image
            src={product.imageUrl}
            alt={product.type}
            fill
            className="object-cover"
            data-ai-hint="fabric clothing"
          />
        </div>
        <div className="flex flex-col">
          <Badge variant="secondary" className="w-fit mb-2 uppercase">{product.category}</Badge>
          <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">{product.type}</h1>
          <p className="text-muted-foreground mt-1 uppercase">STYLE: {product.styleNumber}</p>
          <p className="text-4xl font-bold text-primary mt-4">₹{product.price.toLocaleString()}</p>
          
          <Separator className="my-6" />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
                <p className="text-muted-foreground uppercase">FABRIC</p>
                <p className="font-medium">{product.fabric}</p>
            </div>
             <div>
                <p className="text-muted-foreground uppercase">AVAILABLE SIZES</p>
                <p className="font-medium">{product.size}</p>
            </div>
             <div>
                <p className="text-muted-foreground uppercase">IN STOCK</p>
                <p className="font-medium">{product.stock} PIECES</p>
            </div>
             <div>
                <p className="text-muted-foreground uppercase">PIECES PER PACK</p>
                <p className="font-medium">{product.piecesPerPack} PCS</p>
            </div>
          </div>
          
           <Separator className="my-6" />

           <Card className="bg-muted/40">
             <CardHeader>
                <CardTitle className="uppercase">ADD TO ORDER</CardTitle>
                <CardDescription className="uppercase">Specify the quantity you wish to order.</CardDescription>
             </CardHeader>
             <CardContent className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" onClick={() => handleQuantityChange(-1)}>
                            <Minus className="h-4 w-4"/>
                        </Button>
                        <Input 
                            type="number" 
                            className="w-20 text-center" 
                            value={quantity}
                            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        />
                         <Button variant="outline" size="icon" onClick={() => handleQuantityChange(1)}>
                            <Plus className="h-4 w-4"/>
                        </Button>
                    </div>
                    <Button className="flex-1 uppercase" onClick={handleAddToCart}>
                        <ShoppingCart className="mr-2 h-4 w-4"/>
                        ADD TO ORDER
                    </Button>
                </div>
                 <div className="flex items-center justify-center text-sm text-muted-foreground gap-2 p-2 rounded-md bg-background/50">
                    <Package2 className="h-5 w-5 text-primary" />
                    <span>TOTAL PIECES:</span>
                    <span className="font-bold text-foreground">{quantity * product.piecesPerPack}</span>
                </div>
             </CardContent>
           </Card>

        </div>
      </div>
    </div>
  );
}
