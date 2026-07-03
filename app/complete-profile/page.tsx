'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight, ArrowLeft, CheckCircle } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase/client';
import { toast } from 'sonner';

const profileSchema = z.object({
  photo_url: z.string().optional(),
  profession: z.string().min(1, 'Profession is required'),
  education: z.string().min(1, 'Education is required'),
  income_range: z.string().optional(),
  height_cm: z.number().min(100).max(250).optional(),
  weight_kg: z.number().min(30).max(200).optional(),
  sect: z.string().optional(),
  mother_tongue: z.string().min(1, 'Mother tongue is required'),
  about_me: z.string().min(50, 'Please write at least 50 characters about yourself'),
  partner_preference: z.string().min(20, 'Please describe your partner preferences (min 20 characters)').optional(),
  family_details: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

const steps = [
  { id: 1, title: 'Professional', description: 'Career & Education' },
  { id: 2, title: 'Physical', description: 'Appearance details' },
  { id: 3, title: 'About', description: 'Tell about yourself' },
];

export default function CompleteProfilePage() {
  const router = useRouter();
  const { user, profile, refreshProfile, loading: authLoading } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      photo_url: '',
      profession: '',
      education: '',
      income_range: '',
      height_cm: undefined,
      weight_kg: undefined,
      sect: '',
      mother_tongue: '',
      about_me: '',
      partner_preference: '',
      family_details: '',
    },
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
    if (profile) {
      form.reset({
        photo_url: profile.photo_url || '',
        profession: profile.profession || '',
        education: profile.education || '',
        income_range: profile.income_range || '',
        height_cm: profile.height_cm || undefined,
        weight_kg: profile.weight_kg || undefined,
        sect: profile.sect || '',
        mother_tongue: profile.mother_tongue || '',
        about_me: profile.about_me || '',
        partner_preference: profile.partner_preference || '',
        family_details: profile.family_details || '',
      });
    }
  }, [user, authLoading, profile, router, form]);

  if (authLoading || !user || !profile) {
    return (
      <main className="min-h-screen bg-gray-50 pt-24">
        <div className="container-custom py-8">
          <div className="animate-pulse space-y-4 max-w-2xl mx-auto">
            <div className="h-12 bg-gray-200 rounded w-1/2 mx-auto" />
            <div className="h-64 bg-gray-200 rounded" />
          </div>
        </div>
      </main>
    );
  }

  const nextStep = async () => {
    const fieldsToValidate: (keyof ProfileFormValues)[][] = [
      ['profession', 'education'],
      ['height_cm', 'mother_tongue'],
      ['about_me'],
    ];

    const fields = fieldsToValidate[currentStep - 1];
    const isValid = await form.trigger(fields);

    if (isValid) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      } else {
        await onSubmit();
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      const data = form.getValues();

      const { error } = await supabase
        .from('profiles')
        .update({
          photo_url: data.photo_url || null,
          profession: data.profession,
          education: data.education,
          income_range: data.income_range || null,
          height_cm: data.height_cm || null,
          weight_kg: data.weight_kg || null,
          sect: data.sect || null,
          mother_tongue: data.mother_tongue,
          about_me: data.about_me,
          partner_preference: data.partner_preference || null,
          family_details: data.family_details || null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (error) throw error;

      await refreshProfile();
      toast.success('Profile Updated Successfully', {
        description: 'Your profile is now more visible to potential matches.',
      });
      router.push('/dashboard');
    } catch (error) {
      toast.error('Update Failed', {
        description: 'Failed to update profile. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-24 pb-16">
        <div className="container-custom max-w-2xl">
          {/* Progress */}
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      currentStep >= step.id ? 'bg-navy-600 text-white' : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {currentStep > step.id ? <CheckCircle className="w-6 h-6" /> : step.id}
                  </div>
                  <div className="mt-2 text-center">
                    <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-navy-800' : 'text-gray-400'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-400">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 sm:w-24 h-0.5 mx-4 ${currentStep > step.id ? 'bg-navy-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-display text-2xl text-navy-800">
                {currentStep === 1 && 'Professional Details'}
                {currentStep === 2 && 'Physical Details'}
                {currentStep === 3 && 'About You'}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && 'Tell us about your career and education'}
                {currentStep === 2 && 'Share your physical attributes and background'}
                {currentStep === 3 && 'Write about yourself and what you are looking for'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                  {/* Step 1 - Professional */}
                  {currentStep === 1 && (
                    <>
                      <FormField
                        control={form.control}
                        name="profession"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Profession</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select your profession" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="doctor">Doctor</SelectItem>
                                <SelectItem value="engineer">Engineer</SelectItem>
                                <SelectItem value="teacher">Teacher</SelectItem>
                                <SelectItem value="business">Business Owner</SelectItem>
                                <SelectItem value="government">Government Employee</SelectItem>
                                <SelectItem value="it">IT Professional</SelectItem>
                                <SelectItem value="accountant">Accountant/CA</SelectItem>
                                <SelectItem value="lawyer">Lawyer</SelectItem>
                                <SelectItem value="manager">Manager</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="education"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Highest Education</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select education level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="high_school">High School</SelectItem>
                                <SelectItem value="bachelor">Bachelor&apos;s Degree</SelectItem>
                                <SelectItem value="master">Master&apos;s Degree</SelectItem>
                                <SelectItem value="mphil">M.Phil</SelectItem>
                                <SelectItem value="phd">PhD</SelectItem>
                                <SelectItem value="mbbs">MBBS/MD</SelectItem>
                                <SelectItem value="engineering">Engineering Degree</SelectItem>
                                <SelectItem value="ca">CA/ACCA</SelectItem>
                                <SelectItem value="law">Law Degree</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="income_range"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Annual Income (Optional)</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select income range" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="below_5l">Below PKR 500,000</SelectItem>
                                <SelectItem value="5l_10l">PKR 500,000 - 1,000,000</SelectItem>
                                <SelectItem value="10l_20l">PKR 1,000,000 - 2,000,000</SelectItem>
                                <SelectItem value="20l_50l">PKR 2,000,000 - 5,000,000</SelectItem>
                                <SelectItem value="above_50l">Above PKR 5,000,000</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Step 2 - Physical */}
                  {currentStep === 2 && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="height_cm"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Height (cm)</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="170"
                                  className="h-12"
                                  value={field.value || ''}
                                  onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="weight_kg"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Weight (kg) - Optional</FormLabel>
                              <FormControl>
                                <Input
                                  type="number"
                                  placeholder="70"
                                  className="h-12"
                                  value={field.value || ''}
                                  onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="mother_tongue"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Mother Tongue</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select your mother tongue" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="urdu">Urdu</SelectItem>
                                <SelectItem value="punjabi">Punjabi</SelectItem>
                                <SelectItem value="sindhi">Sindhi</SelectItem>
                                <SelectItem value="pashto">Pashto</SelectItem>
                                <SelectItem value="balochi">Balochi</SelectItem>
                                <SelectItem value="saraiki">Saraiki</SelectItem>
                                <SelectItem value="english">English</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="sect"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Sect (Optional)</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select sect" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="sunni">Sunni</SelectItem>
                                <SelectItem value="shia">Shia</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Step 3 - About */}
                  {currentStep === 3 && (
                    <>
                      <FormField
                        control={form.control}
                        name="about_me"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>About Me</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Write about yourself, your personality, hobbies, interests, values, and what makes you unique..."
                                className="min-h-32 resize-none"
                              />
                            </FormControl>
                            <p className="text-xs text-gray-500">
                              {field.value?.length || 0}/500 characters (minimum 50)
                            </p>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="partner_preference"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Partner Preferences (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Describe what qualities you are looking for in a life partner..."
                                className="min-h-24 resize-none"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="family_details"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Family Details (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                {...field}
                                placeholder="Write about your family background, siblings, parents' occupation..."
                                className="min-h-24 resize-none"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Navigation */}
                  <div className="flex gap-4 pt-6">
                    {currentStep > 1 && (
                      <Button type="button" variant="outline" onClick={prevStep} className="flex-1 h-12 gap-2">
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </Button>
                    )}
                    <Button
                      type="button"
                      onClick={nextStep}
                      className={`${currentStep === 1 ? 'w-full' : 'flex-1'} h-12 bg-navy-600 hover:bg-navy-700 gap-2`}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Saving...' : currentStep === 3 ? 'Complete Profile' : 'Continue'}
                      {!isLoading && <ArrowRight className="w-4 h-4" />}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </main>
  );
}
