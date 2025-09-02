
'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockCustomers } from '@/lib/mock-data';
import { CustomerActions } from './components/customer-actions';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card';
import type { Customer } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const { toast } = useToast();

  const handleStatusChange = (customerId: string, newStatus: 'active' | 'blocked') => {
    setCustomers(customers.map(c => 
      c.id === customerId ? { ...c, status: newStatus } : c
    ));
  };

  const handleUpdateCustomer = (updatedCustomer: Customer) => {
    setCustomers(customers.map(c =>
        c.id === updatedCustomer.id ? updatedCustomer : c
    ));
    toast({
        title: 'Customer Updated',
        description: `Details for ${updatedCustomer.name} have been updated.`
    })
  }


  return (
    <Card>
      <CardHeader>
        <CardTitle className="uppercase">Customer Management</CardTitle>
        <CardDescription className="uppercase">
          View, edit, and manage all customer accounts.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="uppercase">Name</TableHead>
              <TableHead className="hidden md:table-cell uppercase">Email</TableHead>
              <TableHead className="uppercase">Status</TableHead>
              <TableHead className="hidden lg:table-cell uppercase">Personal Address</TableHead>
              <TableHead className="hidden lg:table-cell uppercase">Shop Address</TableHead>
              <TableHead>
                <span className="sr-only uppercase">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {customers.map((customer) => (
              <TableRow key={customer.id}>
                <TableCell className="font-medium">{customer.name}</TableCell>
                <TableCell className="hidden md:table-cell">
                  {customer.email}
                </TableCell>
                <TableCell>
                  <Badge variant={customer.status === 'active' ? 'secondary' : 'destructive'} className="uppercase">
                    {customer.status}
                  </Badge>
                </TableCell>
                <TableCell className="hidden lg:table-cell">{customer.address}</TableCell>
                <TableCell className="hidden lg:table-cell">{customer.shopAddress}</TableCell>
                <TableCell>
                  <CustomerActions customer={customer} onStatusChange={handleStatusChange} onUpdateCustomer={handleUpdateCustomer} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
