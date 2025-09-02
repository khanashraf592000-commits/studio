
'use client';

import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { Customer } from '@/lib/types';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

export function CustomerActions({ customer, onStatusChange, onUpdateCustomer }: { customer: Customer, onStatusChange: (id: string, status: 'active' | 'blocked') => void, onUpdateCustomer: (customer: Customer) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [pin, setPin] = useState(customer.pin);
  const [shopName, setShopName] = useState(customer.shopName);
  const [shopAddress, setShopAddress] = useState(customer.shopAddress);
  const [address, setAddress] = useState(customer.address);

  useEffect(() => {
    if (isOpen) {
        setName(customer.name);
        setEmail(customer.email);
        setPin(customer.pin);
        setShopName(customer.shopName);
        setShopAddress(customer.shopAddress);
        setAddress(customer.address);
    }
  }, [isOpen, customer]);

  const handleBlock = () => {
    const newStatus = customer.status === 'active' ? 'blocked' : 'active';
    onStatusChange(customer.id, newStatus);
    toast({
        title: `Customer ${newStatus === 'blocked' ? 'Blocked' : 'Unblocked'}`,
        description: `${customer.name} has been ${newStatus === 'blocked' ? 'blocked' : 'unblocked'}.`,
        variant: newStatus === 'blocked' ? 'destructive' : 'default',
    });
  };

  const handleSaveChanges = () => {
    onUpdateCustomer({
        ...customer,
        name,
        email,
        pin,
        shopName,
        shopAddress,
        address,
    });
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button aria-haspopup="true" size="icon" variant="ghost">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel className="uppercase">Actions</DropdownMenuLabel>
          <DialogTrigger asChild>
            <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="uppercase">Edit</DropdownMenuItem>
          </DialogTrigger>
          <DropdownMenuItem onClick={handleBlock} className="uppercase">
            {customer.status === 'active' ? 'Block' : 'Unblock'}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="uppercase">Edit Customer: {customer.name}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="uppercase">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="uppercase">Email</Label>
              <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
             <div className="space-y-2">
              <Label htmlFor="shop-name" className="uppercase">Shop Name</Label>
              <Input id="shop-name" value={shopName} onChange={(e) => setShopName(e.target.value)} />
            </div>
             <div className="space-y-2">
              <Label htmlFor="pin" className="uppercase">PIN</Label>
              <Input id="pin" value={pin} onChange={(e) => setPin(e.target.value)} type="text" maxLength={6} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="address" className="uppercase">Personal Address</Label>
              <Textarea id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="shop-address" className="uppercase">Shop Address</Label>
              <Textarea id="shop-address" value={shopAddress} onChange={(e) => setShopAddress(e.target.value)} />
            </div>
          </div>
        </div>
        <div className="flex justify-end">
            <Button onClick={handleSaveChanges} className="uppercase">Save changes</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
