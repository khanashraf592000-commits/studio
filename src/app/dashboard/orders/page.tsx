
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useCart } from '@/hooks/use-cart';
import { ShoppingCart, Trash2, Package, Package2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function OrdersPage() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const hasItems = cart.length > 0;

  const totalAmount = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalPacks = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPieces = cart.reduce((acc, item) => acc + (item.quantity * item.product.piecesPerPack), 0);


  return (
    <div className="container mx-auto py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">
          YOUR ORDER
        </h1>
        <p className="text-muted-foreground mt-2 uppercase">
          REVIEW, EDIT, AND FINALIZE YOUR CURRENT ORDER.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="uppercase">CURRENT ORDER</CardTitle>
          <CardDescription className="uppercase">
            ITEMS YOU HAVE ADDED TO YOUR CURRENT ORDER.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {hasItems ? (
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="hidden sm:table-cell uppercase">IMAGE</TableHead>
                        <TableHead className="uppercase">PRODUCT</TableHead>
                        <TableHead className="text-center uppercase">QUANTITY (PACKS)</TableHead>
                        <TableHead className="text-right uppercase">PRICE</TableHead>
                        <TableHead className="text-right uppercase">SUBTOTAL</TableHead>
                        <TableHead><span className="sr-only">REMOVE</span></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {cart.map(item => (
                        <TableRow key={item.product.id}>
                            <TableCell className="hidden sm:table-cell">
                                <Image 
                                    src={item.product.imageUrl} 
                                    alt={item.product.type} 
                                    width={64} 
                                    height={64}
                                    className="rounded-md object-cover"
                                    data-ai-hint="fabric clothing"
                                />
                            </TableCell>
                            <TableCell className="font-medium">
                                <div className="uppercase">{item.product.type}</div>
                                <div className="text-sm text-muted-foreground uppercase">STYLE: {item.product.styleNumber}</div>
                            </TableCell>
                            <TableCell>
                               <div className="flex items-center justify-center">
                                 <Input 
                                    type="number" 
                                    className="w-20 text-center" 
                                    value={item.quantity}
                                    min="1"
                                    onChange={(e) => updateQuantity(item.product.id, parseInt(e.target.value) || 1)}
                                />
                               </div>
                            </TableCell>
                            <TableCell className="text-right">₹{item.product.price.toLocaleString()}</TableCell>
                            <TableCell className="text-right">₹{(item.product.price * item.quantity).toLocaleString()}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.product.id)}>
                                    <Trash2 className="h-4 w-4 text-destructive" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
          ) : (
            <div className="text-center py-16">
                <ShoppingCart className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold uppercase">YOUR ORDER IS EMPTY</h3>
                <p className="mt-2 text-sm text-muted-foreground uppercase">
                    YOU HAVE NOT ADDED ANY ITEMS TO YOUR ORDER YET.
                </p>
                <Button asChild className="mt-6 uppercase">
                    <Link href="/dashboard/products">BROWSE PRODUCTS</Link>
                </Button>
            </div>
          )}
        </CardContent>
        {hasItems && (
            <CardFooter className="flex flex-col items-end gap-4 bg-muted/50 p-6">
                <div className="w-full max-w-sm space-y-2 text-lg">
                    <div className="flex justify-between items-center text-muted-foreground">
                       <span className="text-sm uppercase flex items-center gap-2"><Package className="w-4 h-4"/> TOTAL PACKS:</span>
                       <span className="font-semibold text-foreground">{totalPacks}</span>
                    </div>
                    <div className="flex justify-between items-center text-muted-foreground">
                        <span className="text-sm uppercase flex items-center gap-2"><Package2 className="w-4 h-4"/> TOTAL PIECES:</span>
                        <span className="font-semibold text-foreground">{totalPieces}</span>
                    </div>
                    <Separator />
                     <div className="flex justify-between font-bold">
                        <span className="uppercase">GRAND TOTAL:</span>
                        <span>₹{totalAmount.toLocaleString()}</span>
                    </div>
                </div>
                <Separator className="my-2" />
                <p className="text-xs text-muted-foreground uppercase text-right max-w-sm">SHIPPING & TAXES CALCULATED AT CHECKOUT.</p>
                <Button asChild size="lg" className="uppercase w-full max-w-sm">
                    <Link href="/dashboard/checkout">PROCEED TO PAYMENT</Link>
                </Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
