'use client';

import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Product } from '@/lib/types';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export function ProductActions({ product }: { product: Product }) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleDelete = () => {
    toast({
        title: `Product Deleted`,
        description: `${product.styleNumber} has been removed from the catalog.`,
        variant: 'destructive',
    });
  };

  return (
    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
    <AlertDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button aria-haspopup="true" size="icon" variant="ghost">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only uppercase">Toggle menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel className="uppercase">Actions</DropdownMenuLabel>
           <DialogTrigger asChild>
             <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="uppercase">Edit</DropdownMenuItem>
           </DialogTrigger>
           <DropdownMenuSeparator />
           <AlertDialogTrigger asChild>
            <DropdownMenuItem className="text-destructive focus:text-destructive uppercase">Delete</DropdownMenuItem>
           </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="uppercase">Edit Product</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="style" className="text-right uppercase">Style No.</Label>
            <Input id="style" defaultValue={product.styleNumber} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="price" className="text-right uppercase">Price</Label>
            <Input id="price" type="number" defaultValue={product.price} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="stock" className="text-right uppercase">Stock</Label>
            <Input id="stock" type="number" defaultValue={product.stock} className="col-span-3" />
          </div>
           <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="pieces" className="text-right uppercase">Pcs/Pack</Label>
            <Input id="pieces" type="number" defaultValue={product.piecesPerPack} className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary" className="uppercase">Cancel</Button>
            </DialogClose>
            <Button onClick={() => setIsEditDialogOpen(false)} className="uppercase">Save changes</Button>
        </DialogFooter>
      </DialogContent>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="uppercase">Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription className="uppercase">
            This action cannot be undone. This will permanently delete the product
            from the catalog.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="uppercase">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90 uppercase">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>

      </AlertDialog>
    </Dialog>
  );
}
