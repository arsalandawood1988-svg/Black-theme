'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, HelpCircle, CreditCard, Shield } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  subject: z.string().min(1, 'Please select a subject'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const contactReasons = [
  { icon: MessageSquare, title: 'General Inquiry', description: 'Questions about our services' },
  { icon: HelpCircle, title: 'Technical Support', description: 'Need help using the platform' },
  { icon: CreditCard, title: 'Membership', description: 'Questions about pricing or payments' },
  { icon: Shield, title: 'Report Abuse', description: 'Report inappropriate behavior' },
];

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('contact_inquiries').insert({
        name: data.name,
        email: data.email,
        phone: data.phone || null,
        subject: data.subject,
        message: data.message,
      });

      if (error) throw error;

      toast.success('Message Sent!', {
        description: 'We will get back to you within 24 hours.',
      });
      form.reset();
    } catch {
      toast.error('Failed to Send', {
        description: 'Please try again or contact us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-12 bg-gradient-to-br from-navy-600 via-navy-700 to-navy-800">
        <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
        <div className="relative container-custom text-center">
          <Badge className="bg-gold-500/20 text-gold-300 border-gold-500/30 mb-6">
            Contact Us
          </Badge>
          <h1 className="heading-xl text-white mb-6">
            We&apos;re Here to <span className="text-gold-400">Help</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have questions or need assistance? Our team is ready to help you on your journey to finding your perfect match.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-8 bg-white border-b">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 -mt-12 relative z-10">
            {[
              { icon: MapPin, title: 'Visit Us', value: '123 Main Street, Lahore, Pakistan' },
              { icon: Phone, title: 'Call Us', value: '+92 300 1234567' },
              { icon: Mail, title: 'Email Us', value: 'info@marhaba.com' },
              { icon: Clock, title: 'Working Hours', value: 'Mon-Sat: 9AM - 6PM' },
            ].map((item) => (
              <Card key={item.title} className="text-center p-4 shadow-lg">
                <div className="w-12 h-12 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-3">
                  <item.icon className="w-6 h-6 text-navy-600" />
                </div>
                <h3 className="font-semibold text-navy-800 mb-1">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.value}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Reasons */}
            <div>
              <h2 className="font-display text-xl font-semibold text-navy-800 mb-6">
                How Can We Help?
              </h2>
              <div className="space-y-4">
                {contactReasons.map((reason) => (
                  <Card key={reason.title} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-0 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-navy-50 flex items-center justify-center flex-shrink-0">
                        <reason.icon className="w-5 h-5 text-navy-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy-800">{reason.title}</h3>
                        <p className="text-gray-600 text-sm">{reason.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-display text-2xl text-navy-800">
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Name</FormLabel>
                              <FormControl>
                                <Input {...field} placeholder="Your name" className="h-12" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input {...field} type="email" placeholder="your@email.com" className="h-12" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone (Optional)</FormLabel>
                              <FormControl>
                                <Input {...field} type="tel" placeholder="+92 300 1234567" className="h-12" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Subject</FormLabel>
                              <Select onValueChange={field.onChange} value={field.value}>
                                <FormControl>
                                  <SelectTrigger className="h-12">
                                    <SelectValue placeholder="Select subject" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="general">General Inquiry</SelectItem>
                                  <SelectItem value="technical">Technical Support</SelectItem>
                                  <SelectItem value="membership">Membership Question</SelectItem>
                                  <SelectItem value="abuse">Report Abuse</SelectItem>
                                  <SelectItem value="feedback">Feedback</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Tell us how we can help..."
                                className="min-h-32 resize-none"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button
                        type="submit"
                        className="w-full md:w-auto h-12 bg-navy-600 hover:bg-navy-700 gap-2"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                        {!isSubmitting && <Send className="w-4 h-4" />}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-white border-t">
        <div className="container-custom">
          <div className="aspect-[16/6] bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
            <div className="text-center text-gray-500">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="font-medium">123 Main Street, Lahore, Pakistan</p>
              <p className="text-sm mt-1">Map integration coming soon</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
