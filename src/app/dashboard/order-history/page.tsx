
'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { History, Package, Package2, CreditCard, TicketPercent } from 'lucide-react';
import { orderStore } from '@/lib/mock-data';
import type { Order } from '@/lib/types';
import Image from 'next/image';

export default function OrderHistoryPage() {
  const [orders] = useState<Order[]>(orderStore.orders);
  const hasHistory = orders.length > 0;

  const getStatusVariant = (status: Order['status']) => {
    switch (status) {
      case 'Pending':
        return 'secondary';
      case 'Shipped':
        return 'default';
      case 'Delivered':
        return 'outline';
      case 'Cancelled':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="container mx-auto py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">
          ORDER HISTORY
        </h1>
        <p className="text-muted-foreground mt-2 uppercase">
          VIEW YOUR PAST ORDERS AND THEIR STATUS.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle className="uppercase">PAST ORDERS</CardTitle>
          <CardDescription className="uppercase">
            A LIST OF ALL YOUR PREVIOUSLY PLACED ORDERS.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {hasHistory ? (
            <Accordion type="single" collapsible className="w-full">
              {orders.map(order => (
                <AccordionItem value={order.id} key={order.id}>
                  <AccordionTrigger className="hover:no-underline">
                    <div className="flex items-center justify-between w-full pr-4">
                      <div className="font-mono text-sm uppercase">#{order.id}</div>
                      <div className="text-sm text-muted-foreground uppercase">
                        {new Date(order.invoiceDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </div>
                      <Badge variant={getStatusVariant(order.status)} className="w-28 justify-center uppercase">{order.status}</Badge>
                      <div className="font-bold text-lg">
                        ₹{order.totalAmount.toLocaleString()}
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="p-4 bg-muted/50 rounded-md">
                       <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6 text-sm">
                            <div className="space-y-2">
                                <h4 className="font-semibold mb-1 uppercase">ORDER SUMMARY</h4>
                                <p className="flex items-center gap-2"><Package className="w-4 h-4"/>{order.totalPacks} PACKS</p>
                                <p className="flex items-center gap-2"><Package2 className="w-4 h-4"/>{order.totalPieces} PIECES</p>
                                {!!order.discount && (
                                    <p className="flex items-center gap-2 text-destructive"><TicketPercent className="w-4 h-4"/>DISCOUNT: ₹{order.discount.toLocaleString()}</p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <h4 className="font-semibold mb-1 uppercase">PAYMENT DETAILS</h4>
                                <p className="flex items-center gap-2"><CreditCard className="w-4 h-4"/>{order.paymentMethod}</p>
                                <p className="text-xs text-muted-foreground uppercase">REF: {order.paymentDetails}</p>
                            </div>
                             <div>
                                <h4 className="font-semibold mb-1 uppercase">SHIPPING ADDRESS</h4>
                                <p>{order.customer.shopAddress}</p>
                            </div>
                       </div>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead className="w-[80px] hidden sm:table-cell uppercase">IMAGE</TableHead>
                            <TableHead className="uppercase">PRODUCT</TableHead>
                            <TableHead className="text-center uppercase">QUANTITY (PACKS)</TableHead>
                            <TableHead className="text-right uppercase">PRICE</TableHead>
                            <TableHead className="text-right uppercase">SUBTOTAL</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {order.items.map(item => (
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
                              <TableCell>
                                <div className="font-medium uppercase">{item.product.type}</div>
                                <div className="text-sm text-muted-foreground uppercase">
                                  STYLE: {item.product.styleNumber}
                                </div>
                              </TableCell>
                              <TableCell className="text-center">{item.quantity}</TableCell>
                              <TableCell className="text-right">₹{item.product.price.toLocaleString()}</TableCell>
                              <TableCell className="text-right">₹{(item.product.price * item.quantity).toLocaleString()}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-16">
              <History className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold uppercase">NO ORDER HISTORY</h3>
              <p className="mt-2 text-sm text-muted-foreground uppercase">
                YOU HAVE NOT PLACED ANY ORDERS YET.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
