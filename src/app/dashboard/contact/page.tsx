'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { mockContactDetails } from '@/lib/mock-data';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactUsPage() {
  const contactDetails = mockContactDetails;

  return (
    <div className="container mx-auto py-8">
      <Card className="max-w-4xl mx-auto shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-headline">Contact Us</CardTitle>
          <CardDescription className="text-lg">
            We'd love to hear from you! Here's how you can reach us.
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-6 space-y-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 p-6 rounded-lg bg-muted/40">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-3">
                    <Phone className="w-6 h-6 text-primary" />
                    <span>Call Us</span>
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                    {contactDetails.phones.filter(p => p).map((phone, index) => (
                        <li key={`phone-${index}`}>
                            <a href={`tel:${phone}`} className="hover:text-primary transition-colors">{phone}</a>
                        </li>
                    ))}
                </ul>
            </div>
             <div className="flex-1 p-6 rounded-lg bg-muted/40">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-3">
                    <Mail className="w-6 h-6 text-primary" />
                    <span>Email Us</span>
                </h3>
                <ul className="space-y-2 text-muted-foreground">
                    {contactDetails.emails.filter(e => e).map((email, index) => (
                         <li key={`email-${index}`}>
                            <a href={`mailto:${email}`} className="hover:text-primary transition-colors">{email}</a>
                        </li>
                    ))}
                </ul>
            </div>
          </div>
          
          <Separator />

          <div>
             <h3 className="text-xl font-semibold mb-4 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-primary" />
                <span>Visit Us</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">{contactDetails.address}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
