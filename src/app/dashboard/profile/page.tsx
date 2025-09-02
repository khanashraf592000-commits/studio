
'use client';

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
import { useToast } from '@/hooks/use-toast';
import { mockCustomers } from '@/lib/mock-data';
import { User } from 'lucide-react';

const profileSchema = z.object({
  name: z.string().min(2, { message: 'NAME MUST BE AT LEAST 2 CHARACTERS.' }),
  email: z.string().email({ message: 'PLEASE ENTER A VALID EMAIL.' }).optional().or(z.literal('')),
  phone: z.string().length(10, { message: 'PHONE NUMBER MUST BE EXACTLY 10 DIGITS.' }),
  address: z.string().min(5, { message: 'ADDRESS MUST BE AT LEAST 5 CHARACTERS.' }),
  pin: z.string().length(6, { message: 'NEW PIN MUST BE EXACTLY 6 DIGITS.' }).optional().or(z.literal('')),
});

export default function ProfilePage() {
  const { toast } = useToast();
  const user = mockCustomers[0]; 

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      pin: '',
    },
  });

  function onSubmit(values: z.infer<typeof profileSchema>) {
    console.log(values);
    toast({
      title: 'PROFILE UPDATED',
      description: 'YOUR DETAILS HAVE BEEN SUCCESSFULLY SAVED.',
    });
  }

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="bg-primary text-primary-foreground rounded-full p-3">
              <User className="w-8 h-8"/>
            </div>
            <div>
              <CardTitle className="text-2xl font-headline uppercase">MY PROFILE</CardTitle>
              <CardDescription className="uppercase">VIEW AND EDIT YOUR PERSONAL INFORMATION.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase">FULL NAME</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase">EMAIL (OPTIONAL)</FormLabel>
                    <FormControl>
                      <Input type="email" {...field} />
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
                    <FormLabel className="uppercase">PHONE NUMBER</FormLabel>
                    <FormControl>
                      <Input type="tel" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="uppercase">ADDRESS</FormLabel>
                    <FormControl>
                      <Input {...field} />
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
                      <FormLabel className="uppercase">CHANGE 6-DIGIT PIN (LEAVE BLANK TO KEEP CURRENT PIN)</FormLabel>
                      <FormControl>
                        <Input type="password" placeholder="••••••" maxLength={6} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              <div className="flex justify-end">
                <Button type="submit" className="uppercase">SAVE CHANGES</Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
