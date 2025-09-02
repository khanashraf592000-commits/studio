import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { mockProducts } from '@/lib/mock-data';
import { ProductActions } from './components/product-actions';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function ProductsPage() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="uppercase">Product Catalog</CardTitle>
                <CardDescription className="uppercase">
                Manage your product inventory and details.
                </CardDescription>
            </div>
            <Button size="sm" className="gap-1" asChild>
                <Link href="/admin/stock">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap uppercase">
                        Add Product
                    </span>
                </Link>
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">
                <span className="sr-only uppercase">Image</span>
              </TableHead>
              <TableHead className="uppercase">Style No.</TableHead>
              <TableHead className="uppercase">Type</TableHead>
              <TableHead className="hidden md:table-cell uppercase">Fabric</TableHead>
              <TableHead className="uppercase">Price</TableHead>
              <TableHead className="uppercase">Pcs/Pack</TableHead>
              <TableHead className="hidden md:table-cell uppercase">Stock</TableHead>
              <TableHead>
                <span className="sr-only uppercase">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockProducts.map((product) => (
              <TableRow key={product.id}>
                <TableCell className="hidden sm:table-cell">
                  <Image
                    alt="Product image"
                    className="aspect-square rounded-md object-cover"
                    height="64"
                    src={product.imageUrl}
                    width="64"
                    data-ai-hint="fabric clothing"
                  />
                </TableCell>
                <TableCell className="font-medium">{product.styleNumber}</TableCell>
                <TableCell>{product.type}</TableCell>
                <TableCell className="hidden md:table-cell">{product.fabric}</TableCell>
                <TableCell>₹{product.price.toLocaleString()}</TableCell>
                <TableCell>{product.piecesPerPack}</TableCell>
                <TableCell className="hidden md:table-cell">{product.stock}</TableCell>
                <TableCell>
                  <ProductActions product={product} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
