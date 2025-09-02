'use client';

import { useState } from 'react';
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
import { PlusCircle, Shield, User, Upload } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import { mockStaff } from '@/lib/mock-data';
import type { Staff, Permission } from '@/lib/types';
import { StaffActions } from './components/staff-actions';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';


const allPermissions: {id: Permission, label: string}[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'customers', label: 'Customers' },
    { id: 'orders', label: 'Orders' },
    { id: 'products', label: 'Products' },
    { id: 'stock', label: 'Stock' },
    { id: 'staff', label: 'Staff' },
    { id: 'payments', label: 'Payments' },
    { id: 'reports', label: 'Reports' },
    { id: 'contact', label: 'Contact Us' },
    { id: 'settings', label: 'Settings' },
]

export default function StaffManagementPage() {
  const { toast } = useToast();
  const [staffList, setStaffList] = useState<Staff[]>(mockStaff);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  
  // New staff form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [pin, setPin] = useState('');
  const [role, setRole] = useState<'admin' | 'staff'>('staff');
  const [permissions, setPermissions] = useState<Permission[]>(['dashboard']);

  const handlePermissionChange = (permission: Permission, checked: boolean) => {
    setPermissions(prev => 
        checked ? [...prev, permission] : prev.filter(p => p !== permission)
    )
  }

  const clearAddForm = () => {
    setName('');
    setEmail('');
    setPhone('');
    setPin('');
    setAddress('');
    setPhotoFile(null);
    setRole('staff');
    setPermissions(['dashboard']);
  }

  const handleAddStaff = () => {
    if(!name || !email || !phone || !pin || !address) {
        toast({
            title: 'Missing Fields',
            description: 'Please fill out all the details for the new staff member.',
            variant: 'destructive',
        });
        return;
    }

    const newStaff: Staff = {
        id: `s${staffList.length + 1}`,
        name,
        email,
        phone,
        pin,
        address,
        photoUrl: photoFile ? URL.createObjectURL(photoFile) : 'https://picsum.photos/100',
        role,
        permissions: role === 'admin' ? allPermissions.map(p => p.id) : permissions
    }

    setStaffList([newStaff, ...staffList]);
    clearAddForm();
    setIsAddDialogOpen(false);
    toast({
        title: 'Staff Member Added',
        description: `${name} has been added to the team.`,
    });
  }

  const handleUpdateStaff = (updatedStaff: Staff) => {
    setStaffList(staffList.map(s => s.id === updatedStaff.id ? updatedStaff : s));
    toast({
        title: 'Staff Updated',
        description: `Details for ${updatedStaff.name} have been updated.`
    })
  }

  const handleDeleteStaff = (staffId: string) => {
    const staffToDelete = staffList.find(s => s.id === staffId);
    if(staffToDelete) {
        setStaffList(staffList.filter(s => s.id !== staffId));
        toast({
            title: 'Staff Member Removed',
            description: `${staffToDelete.name} has been removed.`,
            variant: 'destructive'
        })
    }
  }


  return (
    <div className="grid gap-6">
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle className="uppercase">Staff Management</CardTitle>
                    <CardDescription className="uppercase">
                        Add, edit, or remove staff members and manage their permissions.
                    </CardDescription>
                </div>
                 <DialogTrigger asChild>
                    <Button size="sm" className="gap-1 uppercase">
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                            Add Staff
                        </span>
                    </Button>
                </DialogTrigger>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="hidden w-[64px] sm:table-cell uppercase">Photo</TableHead>
                  <TableHead className="uppercase">Name</TableHead>
                  <TableHead className="uppercase">Role</TableHead>
                  <TableHead className="hidden md:table-cell uppercase">Email</TableHead>
                  <TableHead className="hidden md:table-cell uppercase">Phone</TableHead>
                  <TableHead>
                    <span className="sr-only uppercase">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staffList.map((staff) => (
                  <TableRow key={staff.id}>
                    <TableCell className="hidden sm:table-cell">
                        <Avatar>
                            <AvatarImage src={staff.photoUrl} alt={staff.name} data-ai-hint="person face"/>
                            <AvatarFallback>{staff.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </TableCell>
                    <TableCell className="font-medium">{staff.name}</TableCell>
                     <TableCell>
                        <Badge variant={staff.role === 'admin' ? 'default' : 'secondary'} className="gap-1 uppercase">
                           {staff.role === 'admin' ? <Shield className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
                           <span>{staff.role.charAt(0).toUpperCase() + staff.role.slice(1)}</span>
                        </Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {staff.email}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      {staff.phone}
                    </TableCell>
                    <TableCell>
                      <StaffActions 
                        staff={staff} 
                        allPermissions={allPermissions}
                        onUpdate={handleUpdateStaff}
                        onDelete={handleDeleteStaff}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        
        <DialogContent className="sm:max-w-3xl">
            <DialogHeader>
                <DialogTitle className="uppercase">Add New Staff Member</DialogTitle>
            </DialogHeader>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-4">
                <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="uppercase">Full Name</Label>
                        <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. John Doe" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email" className="uppercase">Email</Label>
                        <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g. john.d@example.com" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone" className="uppercase">Phone</Label>
                        <Input id="phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="e.g. 9876543210" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="pin" className="uppercase">6-Digit PIN</Label>
                        <Input id="pin" type="password" value={pin} onChange={e => setPin(e.target.value)} placeholder="e.g. 123456" maxLength={6} />
                    </div>
                     <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="address" className="uppercase">Address</Label>
                        <Textarea id="address" value={address} onChange={e => setAddress(e.target.value)} placeholder="Enter staff member's address"/>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="role" className="uppercase">Role</Label>
                        <Select value={role} onValueChange={(v) => setRole(v as 'admin' | 'staff')}>
                            <SelectTrigger id="role"><SelectValue placeholder="Select role" /></SelectTrigger>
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
                        <AvatarImage src={photoFile ? URL.createObjectURL(photoFile) : ''} alt="Staff member photo" data-ai-hint="person face" />
                        <AvatarFallback><User className="w-16 h-16 text-muted-foreground"/></AvatarFallback>
                    </Avatar>
                     <Label htmlFor="staff-photo-upload" className={cn(
                        "flex items-center gap-2 cursor-pointer",
                        "h-9 px-3 py-2",
                        "border border-input bg-background",
                        "hover:bg-accent hover:text-accent-foreground",
                        "rounded-md text-sm font-medium",
                        "w-full justify-center uppercase"
                    )}>
                        <Upload className="h-4 w-4" />
                        <span>Choose Photo</span>
                    </Label>
                    <Input id="staff-photo-upload" type="file" className="hidden" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)} />
                </div>
                
                <div className="space-y-4 md:col-span-3">
                    <Label className="uppercase">Permissions</Label>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-md border p-4">
                       {allPermissions.map(p => (
                         <div key={p.id} className="flex items-center space-x-2">
                            <Switch 
                                id={`perm-${p.id}`} 
                                checked={role === 'admin' || permissions.includes(p.id)}
                                onCheckedChange={(checked) => handlePermissionChange(p.id, checked)}
                                disabled={role === 'admin'}
                            />
                            <Label htmlFor={`perm-${p.id}`} className="font-normal uppercase">{p.label}</Label>
                        </div>
                       ))}
                    </div>
                </div>
             </div>
             <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="secondary" onClick={clearAddForm} className="uppercase">Cancel</Button>
                </DialogClose>
                <Button onClick={handleAddStaff} className="uppercase">Add Member</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
