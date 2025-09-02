'use client';

import { MoreHorizontal, Upload, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Staff, Permission } from '@/lib/types';
import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export function StaffActions({ 
    staff, 
    allPermissions,
    onUpdate,
    onDelete,
}: { 
    staff: Staff, 
    allPermissions: {id: Permission, label: string}[],
    onUpdate: (staff: Staff) => void,
    onDelete: (staffId: string) => void,
}) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();

  const [name, setName] = useState(staff.name);
  const [email, setEmail] = useState(staff.email);
  const [phone, setPhone] = useState(staff.phone);
  const [address, setAddress] = useState(staff.address);
  const [pin, setPin] = useState(staff.pin);
  const [role, setRole] = useState(staff.role);
  const [permissions, setPermissions] = useState(staff.permissions);
  const [photoUrl, setPhotoUrl] = useState(staff.photoUrl);
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  useEffect(() => {
    if (isEditDialogOpen) {
        setName(staff.name);
        setEmail(staff.email);
        setPhone(staff.phone);
        setAddress(staff.address);
        setPin(staff.pin);
        setRole(staff.role);
        setPermissions(staff.permissions);
        setPhotoUrl(staff.photoUrl);
        setPhotoFile(null);
    }
  }, [isEditDialogOpen, staff]);

  const handlePermissionChange = (permission: Permission, checked: boolean) => {
    setPermissions(prev => 
        checked ? [...prev, permission] : prev.filter(p => p !== permission)
    )
  }
  
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        setPhotoFile(file);
        setPhotoUrl(URL.createObjectURL(file));
    }
  };

  const handleSaveChanges = () => {
    onUpdate({
        ...staff,
        name,
        email,
        phone,
        address,
        pin,
        role,
        photoUrl,
        permissions: role === 'admin' ? allPermissions.map(p => p.id) : permissions
    });
    setIsEditDialogOpen(false);
  }

  return (
    <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
    <AlertDialog>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button aria-haspopup="true" size="icon" variant="ghost">
            <MoreHorizontal className="h-4 w-4" />
            <span className="sr-only uppercase">Toggle menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel className="uppercase">Actions</DropdownMenuLabel>
           <DialogTrigger asChild>
             <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="uppercase">Edit</DropdownMenuItem>
           </DialogTrigger>
           <DropdownMenuSeparator />
           <AlertDialogTrigger asChild>
            <DropdownMenuItem className="text-destructive focus:text-destructive uppercase">Delete</DropdownMenuItem>
           </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="uppercase">Edit Staff Member</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
             <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="edit-name" className="uppercase">Full Name</Label>
                    <Input id="edit-name" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="edit-email" className="uppercase">Email</Label>
                    <Input id="edit-email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                    <div className="space-y-2">
                    <Label htmlFor="edit-phone" className="uppercase">Phone</Label>
                    <Input id="edit-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                    <div className="space-y-2">
                    <Label htmlFor="edit-pin" className="uppercase">6-Digit PIN</Label>
                    <Input id="edit-pin" type="text" value={pin} onChange={e => setPin(e.target.value)} maxLength={6} />
                </div>
                 <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="edit-address" className="uppercase">Address</Label>
                    <Textarea id="edit-address" value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter staff member's address"/>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="edit-role" className="uppercase">Role</Label>
                    <Select value={role} onValueChange={(v) => setRole(v as 'admin' | 'staff')}>
                        <SelectTrigger id="edit-role"><SelectValue placeholder="Select role" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="staff" className="uppercase">Staff</SelectItem>
                            <SelectItem value="admin" className="uppercase">Admin</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="flex flex-col items-center gap-4">
                <Label className="uppercase">Profile Photo</Label>
                <Avatar className="w-32 h-32 border-4 border-primary/20 shadow-md">
                    <AvatarImage src={photoUrl} alt={name} data-ai-hint="person face" />
                    <AvatarFallback><User className="w-16 h-16 text-muted-foreground"/></AvatarFallback>
                </Avatar>
                    <Label htmlFor={`edit-staff-photo-upload-${staff.id}`} className={cn(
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
                <Input id={`edit-staff-photo-upload-${staff.id}`} type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
            </div>

            <div className="space-y-4 md:col-span-3">
                <Label className="uppercase">Permissions</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-md border p-4">
                    {allPermissions.map(p => (
                        <div key={`edit-${p.id}`} className="flex items-center space-x-2">
                        <Switch 
                            id={`edit-perm-${p.id}`} 
                            checked={role === 'admin' || permissions.includes(p.id)}
                            onCheckedChange={(checked) => handlePermissionChange(p.id, checked)}
                            disabled={role === 'admin'}
                        />
                        <Label htmlFor={`edit-perm-${p.id}`} className="font-normal uppercase">{p.label}</Label>
                    </div>
                    ))}
                </div>
            </div>
            </div>
        <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary" className="uppercase">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveChanges} className="uppercase">Save Changes</Button>
        </DialogFooter>
      </DialogContent>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="uppercase">Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription className="uppercase">
            This action cannot be undone. This will permanently remove {staff.name} from the staff list.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="uppercase">Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => onDelete(staff.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90 uppercase">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>

      </AlertDialog>
    </Dialog>
  );
}
