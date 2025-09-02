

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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { orderStore } from '@/lib/mock-data';
import type { Order } from '@/lib/types';
import Image from 'next/image';
import { Truck, Package, Package2, CreditCard, TicketPercent } from 'lucide-react';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(orderStore.orders);

  const handleStatusChange = (orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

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
    <Card>
      <CardHeader>
        <CardTitle className="uppercase">CUSTOMER ORDERS</CardTitle>
        <CardDescription className="uppercase">
          VIEW AND MANAGE ALL INCOMING ORDERS.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {orders.map(order => (
            <AccordionItem value={order.id} key={order.id}>
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center justify-between w-full pr-4">
                  <div className="flex items-center gap-4">
                     <div className="font-mono text-sm">{order.id}</div>
                     <div>
                        <div className="font-semibold uppercase">{order.customer.name}</div>
                        <div className="text-xs text-muted-foreground uppercase">{order.customer.shopName}</div>
                     </div>
                  </div>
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
                   <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6 text-sm">
                        <div>
                            <h4 className="font-semibold mb-1 uppercase">CUSTOMER DETAILS</h4>
                            <p>{order.customer.name}</p>
                            <p>{order.customer.email}</p>
                            <p>{order.customer.phone}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-1 uppercase">SHIPPING ADDRESS</h4>
                            <p>{order.customer.shopAddress}</p>
                        </div>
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
                        <div className="md:col-span-4">
                            <h4 className="font-semibold mb-1 uppercase">UPDATE STATUS</h4>
                            <Select 
                                value={order.status}
                                onValueChange={(value: Order['status']) => handleStatusChange(order.id, value)}
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Update status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="Pending" className="uppercase">PENDING</SelectItem>
                                    <SelectItem value="Shipped" className="uppercase">SHIPPED</SelectItem>
                                    <SelectItem value="Delivered" className="uppercase">DELIVERED</SelectItem>
                                    <SelectItem value="Cancelled" className="uppercase">CANCELLED</SelectItem>
                                </SelectContent>
                            </Select>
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
      </CardContent>
    </Card>
  );
}
