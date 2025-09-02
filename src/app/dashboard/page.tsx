'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockCustomers } from '@/lib/mock-data';
import { User, Edit, ShoppingBag } from 'lucide-react';

export default function CustomerDashboardPage() {
  const customer = mockCustomers[0];

  return (
    <div className="container mx-auto py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight">
          Welcome, {customer.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground mt-2">
          Here's a quick overview of your account.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <User className="w-6 h-6 text-primary" />
              <span>Your Profile</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Name</p>
              <p>{customer.name}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p>{customer.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <p>{customer.phone}</p>
            </div>
            <Button variant="outline" size="sm" className="gap-2" asChild>
              <Link href="/dashboard/profile">
                <Edit className="w-4 h-4" />
                <span>Edit Profile</span>
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-3">
                    <ShoppingBag className="w-6 h-6 text-primary" />
                    <span>Product Catalog</span>
                </CardTitle>
                <CardDescription>
                    Explore our latest collection of fine fabrics and designs.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
                 <Button className="w-full" asChild>
                    <Link href="/dashboard/products">
                        Browse All Products
                    </Link>
                 </Button>
            </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Your recent orders and activity will be displayed here.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
