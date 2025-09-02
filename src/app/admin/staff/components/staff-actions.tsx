'use client';

import { MoreHorizontal } from 'lucide-react';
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
  const [pin, setPin] = useState(staff.pin);
  const [role, setRole] = useState(staff.role);
  const [permissions, setPermissions] = useState(staff.permissions);

  useEffect(() => {
    if (isEditDialogOpen) {
        setName(staff.name);
        setEmail(staff.email);
        setPhone(staff.phone);
        setPin(staff.pin);
        setRole(staff.role);
        setPermissions(staff.permissions);
    }
  }, [isEditDialogOpen, staff]);

  const handlePermissionChange = (permission: Permission, checked: boolean) => {
    setPermissions(prev => 
        checked ? [...prev, permission] : prev.filter(p => p !== permission)
    )
  }
  
  const handleSaveChanges = () => {
    onUpdate({
        ...staff,
        name,
        email,
        phone,
        pin,
        role,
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
            <span className="sr-only">Toggle menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
           <DialogTrigger asChild>
             <DropdownMenuItem onSelect={(e) => e.preventDefault()}>Edit</DropdownMenuItem>
           </DialogTrigger>
           <DropdownMenuSeparator />
           <AlertDialogTrigger asChild>
            <DropdownMenuItem className="text-destructive focus:text-destructive">Delete</DropdownMenuItem>
           </AlertDialogTrigger>
        </DropdownMenuContent>
      </DropdownMenu>

      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Edit Staff Member</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
            <div className="space-y-2">
                <Label htmlFor="edit-name">Full Name</Label>
                <Input id="edit-name" value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="edit-email">Email</Label>
                <Input id="edit-email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
                <div className="space-y-2">
                <Label htmlFor="edit-phone">Phone</Label>
                <Input id="edit-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
                <div className="space-y-2">
                <Label htmlFor="edit-pin">4-Digit PIN</Label>
                <Input id="edit-pin" type="text" value={pin} onChange={e => setPin(e.target.value)} maxLength={4} />
            </div>
                <div className="space-y-2">
                <Label htmlFor="edit-role">Role</Label>
                <Select value={role} onValueChange={(v) => setRole(v as 'admin' | 'staff')}>
                    <SelectTrigger id="edit-role"><SelectValue placeholder="Select role" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="staff">Staff</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-4 md:col-span-2">
                <Label>Permissions</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 rounded-md border p-4">
                    {allPermissions.map(p => (
                        <div key={`edit-${p.id}`} className="flex items-center space-x-2">
                        <Switch 
                            id={`edit-perm-${p.id}`} 
                            checked={role === 'admin' || permissions.includes(p.id)}
                            onCheckedChange={(checked) => handlePermissionChange(p.id, checked)}
                            disabled={role === 'admin'}
                        />
                        <Label htmlFor={`edit-perm-${p.id}`} className="font-normal">{p.label}</Label>
                    </div>
                    ))}
                </div>
            </div>
            </div>
        <DialogFooter>
            <DialogClose asChild>
                <Button type="button" variant="secondary">Cancel</Button>
            </DialogClose>
            <Button onClick={handleSaveChanges}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently remove {staff.name} from the staff list.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={() => onDelete(staff.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>

      </AlertDialog>
    </Dialog>
  );
}
