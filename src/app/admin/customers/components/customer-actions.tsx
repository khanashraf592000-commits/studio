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

export function CustomerActions({ customer, onStatusChange, onUpdateCustomer }: { customer: Customer, onStatusChange: (id: string, status: 'active' | 'blocked') => void, onUpdateCustomer: (customer: Customer) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();
  const [name, setName] = useState(customer.name);
  const [email, setEmail] = useState(customer.email);
  const [pin, setPin] = useState(customer.pin);

  useEffect(() => {
    if (isOpen) {
        setName(customer.name);
        setEmail(customer.email);
        setPin(customer.pin);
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
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DialogTrigger asChild>
            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>
          </DialogTrigger>
          <DropdownMenuItem onClick={handleBlock}>
            {customer.status === 'active' ? 'Block' : 'Unblock'}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Edit Customer</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="email" className="text-right">
              Email
            </Label>
            <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="col--span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="pin" className="text-right">
              PIN
            </Label>
            <Input id="pin" value={pin} onChange={(e) => setPin(e.target.value)} className="col-span-3" type="text" maxLength={4} />
          </div>
        </div>
        <div className="flex justify-end">
            <Button onClick={handleSaveChanges}>Save changes</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
