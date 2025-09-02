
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { mockContactDetails } from '@/lib/mock-data';

export default function ContactUsPage() {
  const { toast } = useToast();
  const [contactDetails, setContactDetails] = useState(mockContactDetails);


  const handleSaveChanges = () => {
    // In a real app, you'd save this to a database.
    // For now, we just show a confirmation.
    console.log("Updated contact details:", contactDetails);
    toast({
      title: 'Contact Details Updated',
      description: 'Your contact information has been successfully saved.',
    });
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="uppercase">Contact Information</CardTitle>
          <CardDescription className="uppercase">
            Update the contact details that will be displayed to your customers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <Label className="flex items-center gap-2 font-semibold uppercase">
                <Phone className="w-5 h-5 text-primary" />
                <span>Phone & WhatsApp Numbers</span>
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-7">
              <Input 
                value={contactDetails.phones[0]} 
                onChange={e => setContactDetails(prev => ({...prev, phones: [e.target.value, prev.phones[1], prev.phones[2]]}))}
                placeholder="Phone Number 1" 
              />
              <Input 
                value={contactDetails.phones[1]} 
                onChange={e => setContactDetails(prev => ({...prev, phones: [prev.phones[0], e.target.value, prev.phones[2]]}))} 
                placeholder="Phone Number 2" 
              />
               <Input 
                value={contactDetails.phones[2]} 
                onChange={e => setContactDetails(prev => ({...prev, phones: [prev.phones[0], prev.phones[1], e.target.value]}))}
                placeholder="Phone Number 3 (Optional)" 
              />
            </div>
             <p className="pl-7 text-xs text-muted-foreground flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Customers will be able to contact these numbers on WhatsApp.</span>
            </p>
          </div>

          <div className="space-y-4">
            <Label className="flex items-center gap-2 font-semibold uppercase">
                <Mail className="w-5 h-5 text-primary" />
                <span>Email Addresses</span>
            </Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
              <Input 
                value={contactDetails.emails[0]} 
                onChange={e => setContactDetails(prev => ({...prev, emails: [e.target.value, prev.emails[1]]}))} 
                placeholder="Email ID 1" 
                type="email" 
              />
               <Input 
                value={contactDetails.emails[1]} 
                onChange={e => setContactDetails(prev => ({...prev, emails: [prev.emails[0], e.target.value]}))}
                placeholder="Email ID 2" 
                type="email" 
              />
            </div>
          </div>

          <div className="space-y-4">
            <Label className="flex items-center gap-2 font-semibold uppercase">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Business Address</span>
            </Label>
            <div className="pl-7">
                <Textarea 
                    value={contactDetails.address} 
                    onChange={e => setContactDetails(prev => ({...prev, address: e.target.value}))}
                    placeholder="Enter your full business address" 
                />
            </div>
          </div>
          
          <div className="flex justify-end">
            <Button onClick={handleSaveChanges} className="uppercase">Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
