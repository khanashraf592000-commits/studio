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

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-lg border-primary/20">
          <CardHeader className="items-center text-center">
            <Logo className="text-white" />
            <CardTitle className="text-2xl font-headline pt-4 text-white uppercase">Admin Access</CardTitle>
            <CardDescription className="text-gray-400 uppercase">
              Enter your PIN to log in to the management dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-pin-input" className="text-white uppercase">Admin PIN</Label>
              <Input
                id="admin-pin-input"
                type="password"
                placeholder="Enter PIN"
                maxLength={6}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full uppercase" asChild>
              <Link href="/admin/dashboard">Login as Admin</Link>
            </Button>
            <div className="text-center text-sm text-gray-500 uppercase">
              <Link
                href="/"
                className="font-semibold text-accent underline-offset-4 hover:underline"
              >
                Switch to Customer Login
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}
