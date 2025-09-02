'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  // This will be replaced with actual order data
  const hasItems = false;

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
            <div>
              <p>Order items will be listed here.</p>
            </div>
          ) : (
            <div className="text-center py-16">
                <ShoppingCart className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold uppercase">YOUR ORDER IS EMPTY</h3>
                <p className="mt-2 text-sm text-muted-foreground uppercase">
                    You have not added any items to your order yet.
                </p>
                <Button asChild className="mt-6 uppercase">
                    <Link href="/dashboard/products">BROWSE PRODUCTS</Link>
                </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
