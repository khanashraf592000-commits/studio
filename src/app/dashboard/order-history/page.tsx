'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { History } from 'lucide-react';


export default function OrderHistoryPage() {
  // This will be replaced with actual order history data
  const hasHistory = false;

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
            <div>
              <p>Order history will be listed here.</p>
            </div>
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
