
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Logo } from '@/components/logo';
import { Checkbox } from '@/components/ui/checkbox';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg bg-card/95 backdrop-blur-sm border-primary/20">
          <CardHeader className="items-center text-center">
            <Logo />
            <CardTitle className="text-2xl font-headline pt-4 uppercase text-red-500">Customer Login</CardTitle>
            <CardDescription className="uppercase text-gray-400">Enter your PIN to access your account</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="pin" className="uppercase text-red-500">PIN</Label>
              <Input
                id="pin"
                type="password"
                placeholder="••••••"
                maxLength={6}
                autoFocus
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="remember-me" className="border-gray-500 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
              <Label htmlFor="remember-me" className="font-normal uppercase text-gray-300">Remember me</Label>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full uppercase" asChild>
              <Link href="/dashboard">Login</Link>
            </Button>
            <div className="text-center text-sm text-gray-400 uppercase">
              New customer?{' '}
              <Link href="/register" className="font-semibold text-accent underline-offset-4 hover:underline">
                Register here
              </Link>
            </div>
             <div className="text-center text-sm text-gray-400 uppercase">
              <Link href="/admin/login" className="font-semibold text-accent underline-offset-4 hover:underline">
                Switch to Admin Login
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
