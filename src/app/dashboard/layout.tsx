

'use client';

import Link from 'next/link';
import {
  Bell,
  LogOut,
  Palette,
  User,
  Package,
  ShoppingCart,
  History,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Logo } from '@/components/logo';
import { CartProvider } from '@/hooks/use-cart';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/use-cart';

function CartBadge() {
    const { cart } = useCart();
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    if (itemCount === 0) return null;

    return (
        <Badge variant="destructive" className="absolute -top-2 -right-2 px-2">
            {itemCount}
        </Badge>
    );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="flex min-h-screen w-full flex-col">
        <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-accent text-accent-foreground px-4 md:px-6 z-50">
          <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-lg font-semibold md:text-base"
            >
              <Logo className="text-accent-foreground" />
            </Link>
            <Link
              href="/dashboard/products"
              className="transition-colors hover:text-primary uppercase"
            >
              PRODUCTS
            </Link>
             <Link
              href="/dashboard/orders"
              className="transition-colors hover:text-primary uppercase"
            >
              ORDERS
            </Link>
             <Link
              href="/dashboard/order-history"
              className="transition-colors hover:text-primary uppercase"
            >
              ORDER HISTORY
            </Link>
          </nav>
          <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <div className="md:hidden">
               <Link href="/dashboard">
                <Logo className="text-accent-foreground" />
              </Link>
            </div>
            <div className="ml-auto flex-1 sm:flex-initial">
              {/* Future search bar could go here */}
            </div>
            <Button variant="ghost" size="icon" className="rounded-full relative hover:bg-accent/80 hover:text-primary" asChild>
                <Link href="/dashboard/orders">
                    <ShoppingCart className="h-5 w-5" />
                    <span className="sr-only uppercase">VIEW ORDER</span>
                    <CartBadge />
                </Link>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-accent/80 hover:text-primary">
              <Bell className="h-5 w-5" />
              <span className="sr-only uppercase">TOGGLE NOTIFICATIONS</span>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="secondary" size="icon" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <User className="h-5 w-5" />
                  <span className="sr-only uppercase">TOGGLE USER MENU</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel className="uppercase">MY ACCOUNT</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link href="/dashboard/products" className="uppercase"><Package className="mr-2 h-4 w-4"/>PRODUCTS</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/dashboard/orders" className="uppercase"><ShoppingCart className="mr-2 h-4 w-4"/>ORDERS</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/dashboard/order-history" className="uppercase"><History className="mr-2 h-4 w-4"/>ORDER HISTORY</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link href="/dashboard/profile" className="uppercase"><User className="mr-2 h-4 w-4"/>PROFILE</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                 <DropdownMenuItem asChild><Link href="/" className="uppercase"><LogOut className="mr-2 h-4 w-4"/>LOGOUT</Link></DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8 bg-muted/40">{children}</main>
      </div>
    </CartProvider>
  );
}
