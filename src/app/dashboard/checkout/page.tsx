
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
import { CheckCircle, Package, Package2, ShoppingCart, CreditCard, TicketPercent, Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { mockCustomers, orderStore, mockContactDetails } from '@/lib/mock-data';
import { useState } from 'react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const hasItems = cart.length > 0;
  
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Bank Transfer' | undefined>();
  const [paymentDetails, setPaymentDetails] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const totalPacks = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPieces = cart.reduce((acc, item) => acc + (item.quantity * item.product.piecesPerPack), 0);
  const totalAmount = subtotal - discount;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'DISCOUNT10') {
      const discountAmount = subtotal * 0.10;
      setDiscount(discountAmount);
      toast({
        title: "COUPON APPLIED",
        description: `You've received a 10% discount!`,
      });
    } else {
      setDiscount(0);
      toast({
        title: "INVALID COUPON",
        description: "The coupon code you entered is not valid.",
        variant: "destructive",
      });
    }
  };
  
  // Using the first mock customer for this example
  const currentCustomer = mockCustomers[0];
  const contactDetails = mockContactDetails;

  const handleConfirmOrder = () => {
    if (!paymentMethod) {
        toast({
            title: 'PAYMENT METHOD REQUIRED',
            description: 'PLEASE SELECT A PAYMENT METHOD TO PROCEED.',
            variant: 'destructive',
        });
        return;
    }
    if (!paymentDetails) {
        toast({
            title: 'PAYMENT DETAILS REQUIRED',
            description: 'PLEASE ENTER YOUR PAYMENT TRANSACTION DETAILS.',
            variant: 'destructive',
        });
        return;
    }

    orderStore.addOrder({
        customer: currentCustomer,
        items: cart,
        totalAmount: totalAmount,
        totalPacks,
        totalPieces,
        paymentMethod: paymentMethod,
        paymentDetails: paymentDetails,
        discount: discount,
        couponCode: discount > 0 ? couponCode : undefined,
    });
    
    toast({
      title: "ORDER PLACED SUCCESSFULLY",
      description: "THANK YOU FOR YOUR PURCHASE! YOUR ORDER IS BEING PROCESSED.",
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

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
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
                    <div className="flex justify-between">
                        <span className="text-sm uppercase">SUBTOTAL:</span>
                        <span className="text-foreground">₹{subtotal.toLocaleString()}</span>
                    </div>
                    {discount > 0 && (
                        <div className="flex justify-between text-destructive">
                           <span className="text-sm uppercase flex items-center gap-2"><TicketPercent className="w-4 h-4" /> DISCOUNT ({couponCode.toUpperCase()}):</span>
                           <span>- ₹{discount.toLocaleString()}</span>
                        </div>
                    )}
                    <Separator />
                    <div className="flex justify-between font-bold">
                        <span className="uppercase">GRAND TOTAL:</span>
                        <span className="text-foreground">₹{totalAmount.toLocaleString()}</span>
                    </div>
                    </div>
                </CardFooter>
                )}
            </Card>
        </div>
        
        {hasItems && (
            <div className="md:col-span-1 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="uppercase flex items-center gap-2"><TicketPercent className="w-6 h-6"/> APPLY COUPON</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center space-x-2">
                            <Input 
                                placeholder="Enter Coupon Code" 
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value)}
                            />
                            <Button onClick={handleApplyCoupon} className="uppercase">Apply</Button>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="uppercase flex items-center gap-2"><CreditCard className="w-6 h-6"/> PAYMENT</CardTitle>
                        <CardDescription className="uppercase">CHOOSE YOUR PAYMENT METHOD.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                       <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as any)}>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="UPI" id="upi"/>
                                <Label htmlFor="upi" className="uppercase font-medium">UPI / QR CODE</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Bank Transfer" id="bank"/>
                                <Label htmlFor="bank" className="uppercase font-medium">BANK TRANSFER</Label>
                            </div>
                       </RadioGroup>
                       {paymentMethod && (
                         <div className="space-y-2">
                            <Label htmlFor="payment-details" className="uppercase">{paymentMethod === 'UPI' ? 'UPI Transaction ID' : 'Bank Reference No.'}</Label>
                            <Input 
                                id="payment-details" 
                                placeholder="ENTER TRANSACTION ID"
                                value={paymentDetails}
                                onChange={e => setPaymentDetails(e.target.value)}
                            />
                         </div>
                       )}
                    </CardContent>
                    <CardFooter className="flex-col gap-4">
                        <p className="text-xs text-muted-foreground text-center uppercase">
                            THIS IS A SIMULATED PAYMENT. NO REAL TRANSACTION WILL OCCUR.
                        </p>
                        <Button size="lg" className="uppercase w-full" onClick={handleConfirmOrder}>
                            <CheckCircle className="mr-2 h-5 w-5" />
                            CONFIRM ORDER & PAY
                        </Button>
                    </CardFooter>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="uppercase">NEED HELP?</CardTitle>
                        <CardDescription className="uppercase">CONTACT US FOR ASSISTANCE</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                        <div className="flex items-start gap-4">
                            <Phone className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold uppercase">PHONE</h4>
                                <div className="text-muted-foreground">
                                    {contactDetails.phones.filter(p => p).map((phone, index) => (
                                        <div key={index} className="flex flex-col">
                                            <a href={`tel:${phone}`} className="hover:underline">{phone}</a>
                                            <a href={`https://wa.me/91${phone}`} target="_blank" rel="noopener noreferrer" className="text-xs text-green-500 hover:underline flex items-center gap-1">
                                               <MessageSquare className="w-3 h-3" /> WhatsApp
                                            </a>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <Mail className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold uppercase">EMAIL</h4>
                                <div className="text-muted-foreground">
                                    {contactDetails.emails.filter(e => e).map((email, index) => (
                                        <a key={index} href={`mailto:${email}`} className="block hover:underline">{email}</a>
                                    ))}
                                </div>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <MapPin className="w-5 h-5 mt-1 text-primary flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold uppercase">ADDRESS</h4>
                                <a 
                                    href="https://www.google.com/maps/search/?api=1&query=king%20traders%20ajmal%20khan"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground hover:underline"
                                >
                                    {contactDetails.address}
                                </a>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        )}
      </div>
    </div>
  );
}
