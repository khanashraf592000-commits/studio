import Image from 'next/image';
import type { Product } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <CardHeader className="p-0">
        <div className="relative aspect-[4/5] w-full">
          <Image
            src={product.imageUrl}
            alt={product.type}
            fill
            className="object-cover"
            data-ai-hint="fabric clothing"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <Badge variant="secondary" className="mb-2 uppercase">{product.fabric}</Badge>
        <CardTitle className="text-lg font-semibold leading-tight mb-1 uppercase">{product.type}</CardTitle>
        <CardDescription className="uppercase">STYLE: {product.styleNumber}</CardDescription>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between items-center">
        <p className="text-xl font-bold text-foreground">₹{product.price.toLocaleString()}</p>
        <Button asChild className="uppercase">
          <Link href={`/dashboard/products/${product.id}`}>VIEW</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
