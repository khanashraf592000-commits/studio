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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Logo } from '@/components/logo';

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4">
      <div className="w-full max-w-md">
        <Tabs defaultValue="admin-pin" className="w-full">
          <Card className="shadow-lg border-primary/20">
            <CardHeader className="items-center text-center">
              <Logo className="text-white" />
              <CardTitle className="text-2xl font-headline pt-4 text-white">Admin Access</CardTitle>
              <CardDescription className="text-gray-400">
                Log in to the management dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="admin-pin">Admin PIN</TabsTrigger>
                <TabsTrigger value="master-pin">Master PIN</TabsTrigger>
              </TabsList>
              <TabsContent value="admin-pin">
                <div className="space-y-2">
                  <Label htmlFor="admin-pin-input" className="text-white">Admin PIN</Label>
                  <Input
                    id="admin-pin-input"
                    type="password"
                    placeholder="••••"
                    maxLength={4}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
              </TabsContent>
              <TabsContent value="master-pin">
                <div className="space-y-2">
                  <Label htmlFor="master-pin-input" className="text-white">Master PIN</Label>
                  <Input
                    id="master-pin-input"
                    type="password"
                    placeholder="••••••"
                    maxLength={6}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
              </TabsContent>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button className="w-full" variant="destructive" asChild>
                <Link href="/admin/dashboard">Login as Admin</Link>
              </Button>
              <div className="text-center text-sm text-gray-500">
                <Link
                  href="/"
                  className="font-semibold text-accent underline-offset-4 hover:underline"
                >
                  Switch to Customer Login
                </Link>
              </div>
            </CardFooter>
          </Card>
        </Tabs>
      </div>
    </main>
  );
}
