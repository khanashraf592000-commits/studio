'use client';

import Image from 'next/image';
import { notFound } from 'next/navigation';
import { mockProducts } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const product = mockProducts.find((p) => p.id === params.id);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    notFound();
  }

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, prev + amount));
  };
  
  const handleAddToCart = () => {
    toast({
        title: "ITEM ADDED TO ORDER",
        description: `${quantity} x ${product.type} (${product.styleNumber}) has been added.`,
    })
  }

  return (
    <div className="container mx-auto py-8">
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
                <CardDescription className="uppercase">SPECIFY THE QUANTITY YOU WISH TO ORDER.</CardDescription>
             </CardHeader>
             <CardContent className="flex items-center gap-4">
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
             </CardContent>
           </Card>

        </div>
      </div>
    </div>
  );
}
