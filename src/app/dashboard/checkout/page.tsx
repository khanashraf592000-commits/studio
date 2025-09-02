
'use client';

import { useCart } from '@/hooks/use-cart';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { CheckCircle, Package, Package2, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { mockCustomers, orderStore } from '@/lib/mock-data';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const hasItems = cart.length > 0;

  const totalAmount = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalPacks = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPieces = cart.reduce((acc, item) => acc + (item.quantity * item.product.piecesPerPack), 0);
  
  // Using the first mock customer for this example
  const currentCustomer = mockCustomers[0];

  const handleConfirmOrder = () => {
    // In a real app, you would process the payment here.
    // For now, we'll just add the order to our mock store.
    orderStore.addOrder({
        customer: currentCustomer,
        items: cart,
        totalAmount,
        totalPacks,
        totalPieces,
    });
    
    toast({
      title: "ORDER PLACED SUCCESSFULLY",
      description: "Thank you for your purchase! Your order is being processed.",
    });
    clearCart();
    router.push('/dashboard/order-history');
  };

  return (
    <div className="container mx-auto py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">
          CHECKOUT
        </h1>
        <p className="text-muted-foreground mt-2 uppercase">
          PLEASE REVIEW AND CONFIRM YOUR ORDER.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="uppercase">ORDER SUMMARY</CardTitle>
          <CardDescription className="uppercase">
            THIS IS THE FINAL STEP BEFORE PLACING YOUR ORDER.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {hasItems ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="uppercase">PRODUCT</TableHead>
                  <TableHead className="text-center uppercase">QUANTITY (PACKS)</TableHead>
                  <TableHead className="text-right uppercase">SUBTOTAL</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cart.map(item => (
                  <TableRow key={item.product.id}>
                    <TableCell className="font-medium">
                      <div className="uppercase">{item.product.type}</div>
                      <div className="text-sm text-muted-foreground uppercase">STYLE: {item.product.styleNumber}</div>
                    </TableCell>
                    <TableCell className="text-center">{item.quantity}</TableCell>
                    <TableCell className="text-right">₹{(item.product.price * item.quantity).toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center py-16">
              <ShoppingCart className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold uppercase">YOUR ORDER IS EMPTY</h3>
              <p className="mt-2 text-sm text-muted-foreground uppercase">
                THERE ARE NO ITEMS TO CHECK OUT.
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
                <span className="text-sm uppercase flex items-center gap-2"><Package className="w-4 h-4" /> TOTAL PACKS:</span>
                <span className="font-semibold text-foreground">{totalPacks}</span>
              </div>
              <div className="flex justify-between items-center text-muted-foreground">
                <span className="text-sm uppercase flex items-center gap-2"><Package2 className="w-4 h-4" /> TOTAL PIECES:</span>
                <span className="font-semibold text-foreground">{totalPieces}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold">
                <span className="uppercase">GRAND TOTAL:</span>
                <span>₹{totalAmount.toLocaleString()}</span>
              </div>
            </div>
            <Separator className="my-2" />
            <Button size="lg" className="uppercase w-full max-w-sm" onClick={handleConfirmOrder}>
              <CheckCircle className="mr-2 h-5 w-5" />
              CONFIRM ORDER & PAY
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
