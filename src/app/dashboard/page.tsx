
'use client';

import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockCustomers, mockProducts, mockContactDetails } from '@/lib/mock-data';
import { Mail, Phone, MapPin, ArrowRight, MessageSquare } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';

export default function CustomerDashboardPage() {
  const customer = mockCustomers[0];
  const latestProducts = mockProducts.slice(0, 5);
  const contactDetails = mockContactDetails;

  return (
    <div className="container mx-auto py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline tracking-tight uppercase">
          Welcome, {customer.name.split(' ')[0]}!
        </h1>
        <p className="text-muted-foreground mt-2 uppercase">
          Here's a quick overview of our latest products and how to reach us.
        </p>
      </header>
      
      <Card className="mb-8 shadow-lg">
        <CardHeader>
            <CardTitle className="uppercase">Latest Arrivals</CardTitle>
            <CardDescription className="uppercase">Check out the newest additions to our collection.</CardDescription>
        </CardHeader>
        <CardContent>
            <Carousel
                opts={{
                align: "start",
                loop: true,
                }}
                className="w-full"
            >
                <CarouselContent>
                {latestProducts.map((product) => (
                    <CarouselItem key={product.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                        <Card className="overflow-hidden">
                            <CardContent className="p-0">
                                <div className="relative aspect-[4/5] w-full">
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.type}
                                        fill
                                        className="object-cover"
                                        data-ai-hint="fabric clothing"
                                    />
                                </div>
                                <div className="p-4">
                                     <h3 className="font-semibold text-lg uppercase">{product.type}</h3>
                                     <p className="text-sm text-muted-foreground uppercase">Style: {product.styleNumber}</p>
                                     <p className="text-lg font-bold mt-2 text-foreground">₹{product.price.toLocaleString()}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    </CarouselItem>
                ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </CardContent>
        <CardFooter className="justify-end">
            <Button asChild className="uppercase">
                <Link href="/dashboard/products">
                    <span>View All Products</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
            </Button>
        </CardFooter>
      </Card>

      <Card>
         <CardHeader>
            <CardTitle className="uppercase">Contact Information</CardTitle>
            <CardDescription className="uppercase">Get in touch with us for any inquiries.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-6">
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Phone className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-semibold uppercase">Call Us</h3>
                    <div className="text-muted-foreground space-y-1">
                        {contactDetails.phones.filter(p => p).map((phone, index) => (
                            <div key={index} className="flex flex-col">
                                <a href={`tel:${phone}`} className="hover:underline">{phone}</a>
                                <a href={`https://wa.me/91${phone}`} target="_blank" rel="noopener noreferrer" className="text-xs text-green-500 hover:underline flex items-center gap-1">
                                    <MessageSquare className="w-3 h-3" /> WhatsApp
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
             <div className="flex items-start gap-4">
                 <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <Mail className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-semibold uppercase">Email Us</h3>
                    <div className="text-muted-foreground">
                         {contactDetails.emails.filter(e => e).map((email, index) => (
                            <a key={index} href={`mailto:${email}`} className="block hover:underline">{email}</a>
                        ))}
                    </div>
                </div>
            </div>
             <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full">
                    <MapPin className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="font-semibold uppercase">Visit Us</h3>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=king%20traders%20ajmal%20khan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:underline"
                    >
                      {contactDetails.address}
                    </a>
                </div>
            </div>
        </CardContent>
      </Card>

    </div>
  );
}
