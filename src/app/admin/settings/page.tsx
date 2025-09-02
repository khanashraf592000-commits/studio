'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { KeyRound, UserCircle } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

export default function SettingsPage() {
    const { toast } = useToast();

    const handleReset = (pinType: string) => {
        toast({
            title: `${pinType} PIN Reset`,
            description: `The ${pinType.toLowerCase()} PIN has been successfully reset.`,
            variant: "destructive",
        })
    }

    const handleProfileUpdate = () => {
        toast({
            title: 'Profile Updated',
            description: 'Your personal details have been saved.',
        })
    }

  return (
    <div className="grid gap-6">
       <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>
            Update your administrator profile details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
           <div className="flex items-start gap-4">
                <UserCircle className="w-10 h-10 text-muted-foreground mt-2" />
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="admin-name">Admin Name</Label>
                        <Input id="admin-name" defaultValue="Admin User" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-email">Admin Email</Label>
                        <Input id="admin-email" type="email" defaultValue="admin@kingtraders.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-phone">Admin Phone</Label>
                        <Input id="admin-phone" type="tel" defaultValue="9876543210" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="admin-pin">Current Admin PIN</Label>
                        <Input id="admin-pin" type="password" defaultValue="1234" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="admin-address">Admin Address</Label>
                        <Textarea id="admin-address" defaultValue="123 Admin Lane, Management City" />
                    </div>
                </div>
           </div>
           <div className="flex justify-end">
                <Button onClick={handleProfileUpdate}>Save Profile</Button>
           </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>PIN Management</CardTitle>
          <CardDescription>
            Manage administrator PIN for secure access.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="new-admin-pin">New Admin PIN</Label>
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-muted-foreground" />
                <Input id="new-admin-pin" type="password" placeholder="Enter new 4-digit PIN" maxLength={4} />
              </div>
            </div>
            <Button variant="destructive" onClick={() => handleReset('Admin')}>Reset Admin PIN</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
