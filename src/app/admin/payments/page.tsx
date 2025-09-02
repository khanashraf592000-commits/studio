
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
import { orderStore } from '@/lib/mock-data';
import type { Order } from '@/lib/types';
import { CreditCard, Banknote, Calendar, User } from 'lucide-react';

export default function AdminPaymentsPage() {
  const [orders, setOrders] = useState<Order[]>(orderStore.orders);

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
        <CardTitle className="uppercase">Payment Transactions</CardTitle>
        <CardDescription className="uppercase">
          A log of all payments received from customers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="uppercase">Order ID</TableHead>
              <TableHead className="uppercase">Customer</TableHead>
              <TableHead className="hidden md:table-cell uppercase">Invoice Date</TableHead>
              <TableHead className="hidden md:table-cell uppercase">Payment Date</TableHead>
              <TableHead className="uppercase">Amount</TableHead>
              <TableHead className="hidden lg:table-cell uppercase">Method</TableHead>
              <TableHead className="text-right uppercase">Order Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map(order => (
              <TableRow key={order.id}>
                <TableCell className="font-mono">{order.id}</TableCell>
                <TableCell>
                  <div className="font-medium uppercase">{order.customer.name}</div>
                  <div className="text-xs text-muted-foreground uppercase">{order.customer.shopName}</div>
                </TableCell>
                <TableCell className="hidden md:table-cell uppercase">
                  {new Date(order.invoiceDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </TableCell>
                 <TableCell className="hidden md:table-cell uppercase">
                  {new Date(order.paymentDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                </TableCell>
                <TableCell className="font-semibold">
                  ₹{order.totalAmount.toLocaleString()}
                </TableCell>
                <TableCell className="hidden lg:table-cell">
                    <Badge variant="secondary" className="gap-1.5">
                       {order.paymentMethod === 'UPI' ? <CreditCard className="w-3.5 h-3.5" /> : <Banknote className="w-3.5 h-3.5" />}
                       <span className="uppercase">{order.paymentMethod}</span>
                    </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Badge variant={getStatusVariant(order.status)} className="uppercase">
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
