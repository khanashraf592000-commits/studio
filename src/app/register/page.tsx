
'use client';

import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/logo';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

const registerSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z.string().min(10, { message: 'Phone number must be at least 10 digits.' }),
  shopName: z.string().min(2, { message: 'Shop name must be at least 2 characters.' }),
  shopAddress: z.string().min(5, { message: 'Shop address must be at least 5 characters.' }),
  personalAddress: z.string().min(5, { message: 'Personal address must be at least 5 characters.'}),
  pin: z.string().length(6, { message: 'PIN must be 6 digits.' }),
});

export default function RegisterPage() {
  const { toast } = useToast();

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      phone: '',
      shopName: '',
      shopAddress: '',
      personalAddress: '',
      pin: '',
    },
  });

  function onSubmit(values: z.infer<typeof registerSchema>) {
    console.log(values);
    toast({
      title: 'Registration Successful',
      description: 'Your account has been created. Please log in.',
    });
    // In a real app, you would probably redirect the user
    // e.g., router.push('/');
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <div className="w-full max-w-lg">
        <Card className="shadow-lg">
          <CardHeader className="items-center text-center">
            <Logo />
            <CardTitle className="text-2xl font-headline pt-4 uppercase">Create an Account</CardTitle>
            <CardDescription className="uppercase">
              Join KING TRADER Hub to manage your profile and browse products.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="uppercase">Full Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. Aarav Sharma" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="uppercase">Phone Number</FormLabel>
                        <FormControl>
                            <Input type="tel" placeholder="e.g. 9876543210" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="shopName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel className="uppercase">Shop Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g. Sharma Textiles" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                        control={form.control}
                        name="pin"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel className="uppercase">Create 6-Digit PIN</FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="••••••" maxLength={6} {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    <FormField
                        control={form.control}
                        name="personalAddress"
                        render={({ field }) => (
                            <FormItem className="md:col-span-2">
                            <FormLabel className="uppercase">Personal Address</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Your residential address" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    <FormField
                    control={form.control}
                    name="shopAddress"
                    render={({ field }) => (
                        <FormItem className="md:col-span-2">
                        <FormLabel className="uppercase">Shop Address</FormLabel>
                        <FormControl>
                            <Textarea placeholder="e.g. 123 Textile Market, Surat" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                
                <Button type="submit" className="w-full uppercase">
                  Register
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardDescription className="p-6 pt-2 text-center text-sm uppercase">
            Already have an account?{' '}
            <Link href="/" className="font-semibold text-primary underline-offset-4 hover:underline">
              Login
            </Link>
          </CardDescription>
        </Card>
      </div>
    </main>
  );
}
