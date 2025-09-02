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
import { KeyRound } from 'lucide-react';

export default function SettingsPage() {
    const { toast } = useToast();

    const handleReset = (pinType: string) => {
        toast({
            title: `${pinType} PIN Reset`,
            description: `The ${pinType.toLowerCase()} PIN has been successfully reset.`,
            variant: "destructive",
        })
    }
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle>PIN Management</CardTitle>
          <CardDescription>
            Manage administrator and master PINs for secure access.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="admin-pin">New Admin PIN</Label>
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-muted-foreground" />
                <Input id="admin-pin" type="password" placeholder="Enter new 4-digit PIN" maxLength={4} />
              </div>
            </div>
            <Button variant="destructive" onClick={() => handleReset('Admin')}>Reset Admin PIN</Button>
          </div>
          <div className="flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="master-pin">New Master PIN</Label>
               <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-muted-foreground" />
                <Input id="master-pin" type="password" placeholder="Enter new 6-digit PIN" maxLength={6} />
              </div>
            </div>
            <Button variant="destructive" onClick={() => handleReset('Master')}>Reset Master PIN</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
