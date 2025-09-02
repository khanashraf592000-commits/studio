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
import { KeyRound, Upload, Building } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/logo';

export default function SettingsPage() {
    const { toast } = useToast();
    const [adminImage, setAdminImage] = useState('https://picsum.photos/100');
    const [logoFile, setLogoFile] = useState<File | null>(null);
    const [logoPreview, setLogoPreview] = useState<string | null>(null);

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
    
    const handleBrandUpdate = () => {
        if (!logoFile) {
            toast({
                title: 'No Logo Selected',
                description: 'Please choose a logo file to upload.',
                variant: 'destructive',
            })
            return;
        }
        toast({
            title: 'Brand Settings Updated',
            description: 'Your new logo has been saved.',
        })
    }

    const handleAdminImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setAdminImage(URL.createObjectURL(file));
             toast({
                title: 'Image Selected',
                description: 'Click "Save Profile" to apply the changes.',
            });
        }
    };
    
    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setLogoFile(file);
            setLogoPreview(URL.createObjectURL(file));
        }
    };

  return (
    <div className="grid gap-6">
       <Card>
        <CardHeader>
          <CardTitle className="uppercase">Profile Information</CardTitle>
          <CardDescription className="uppercase">
            Update your administrator profile details.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
           <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex flex-col items-center gap-4 w-full md:w-48">
                    <Avatar className="w-32 h-32 border-4 border-primary/20 shadow-md">
                        <AvatarImage src={adminImage} alt="Admin" data-ai-hint="profile picture" />
                        <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                     <Label htmlFor="admin-photo-upload" className={cn(
                        "flex items-center gap-2 cursor-pointer",
                        "h-9 px-3 py-2",
                        "border border-input bg-background",
                        "hover:bg-accent hover:text-accent-foreground",
                        "rounded-md text-sm font-medium",
                        "w-full justify-center uppercase"
                    )}>
                        <Upload className="h-4 w-4" />
                        <span>Change Photo</span>
                    </Label>
                    <Input id="admin-photo-upload" type="file" className="hidden" accept="image/*" onChange={handleAdminImageChange} />
                </div>
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="admin-name" className="uppercase">Admin Name</Label>
                        <Input id="admin-name" defaultValue="Admin User" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-email" className="uppercase">Admin Email</Label>
                        <Input id="admin-email" type="email" defaultValue="admin@kingtraders.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="admin-phone" className="uppercase">Admin Phone</Label>
                        <Input id="admin-phone" type="tel" defaultValue="9876543210" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="admin-pin" className="uppercase">Current Admin PIN</Label>
                        <Input id="admin-pin" type="password" defaultValue="123456" maxLength={6} />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="admin-address" className="uppercase">Admin Address</Label>
                        <Textarea id="admin-address" defaultValue="123 Admin Lane, Management City" />
                    </div>
                </div>
           </div>
           <div className="flex justify-end">
                <Button onClick={handleProfileUpdate} className="uppercase">Save Profile</Button>
           </div>
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle className="uppercase">Brand Management</CardTitle>
          <CardDescription className="uppercase">
            Manage your business logo.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className="flex items-center gap-6">
                <div className="w-48 flex flex-col items-center gap-4">
                    <Label className="uppercase">Current Logo</Label>
                    <div className="p-4 rounded-lg border bg-muted flex items-center justify-center">
                        {logoPreview ? (
                            <img src={logoPreview} alt="New Logo Preview" className="max-h-20"/>
                        ) : (
                             <Logo className="text-black dark:text-white" />
                        )}
                    </div>
                </div>
                <div className="flex-1 space-y-2">
                    <Label className="uppercase">Upload New Logo</Label>
                    <div className="flex items-center gap-4">
                        <Label htmlFor="logo-upload" className={cn(
                            "flex items-center gap-2 cursor-pointer",
                            "h-10 px-4 py-2",
                            "border border-input bg-background",
                            "hover:bg-accent hover:text-accent-foreground",
                            "rounded-md text-sm font-medium uppercase",
                        )}>
                            <Upload className="h-4 w-4" />
                            <span>Choose Logo</span>
                        </Label>
                         <Input id="logo-upload" type="file" className="hidden" accept="image/jpeg" onChange={handleLogoChange} />
                         {logoFile && <span className="text-sm text-muted-foreground">{logoFile.name}</span>}
                    </div>
                    <p className="text-xs text-muted-foreground uppercase">Only JPG files are accepted.</p>
                </div>
            </div>

           <div className="flex justify-end">
                <Button onClick={handleBrandUpdate} className="uppercase">Save Brand Settings</Button>
           </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="uppercase">PIN Management</CardTitle>
          <CardDescription className="uppercase">
            Manage administrator PIN for secure access.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex items-end gap-4">
            <div className="flex-1 space-y-2">
              <Label htmlFor="new-admin-pin" className="uppercase">New Admin PIN</Label>
              <div className="flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-muted-foreground" />
                <Input id="new-admin-pin" type="password" placeholder="Enter new 6-digit PIN" maxLength={6} />
              </div>
            </div>
            <Button variant="destructive" onClick={() => handleReset('Admin')} className="uppercase">Reset Admin PIN</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
