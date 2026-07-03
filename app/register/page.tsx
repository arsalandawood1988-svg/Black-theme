'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase/client';
import { Heart, Mail, Lock, User, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import { toast } from 'sonner';

const registerSchema = z.object({
  // Step 1 - Account
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  // Step 2 - Personal
  first_name: z.string().min(2, 'First name is required'),
  last_name: z.string().min(2, 'Last name is required'),
  gender: z.enum(['male', 'female']),
  date_of_birth: z.string().min(1, 'Date of birth is required'),
  marital_status: z.enum(['never_married', 'divorced', 'widowed']),
  // Step 3 - Location
  city: z.string().min(1, 'City is required'),
  country: z.string().min(1, 'Country is required'),
  phone: z.string().optional(),
  // Terms
  terms: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type RegisterFormValues = z.infer<typeof registerSchema>;

const steps = [
  { id: 1, title: 'Account', description: 'Create your account' },
  { id: 2, title: 'Personal', description: 'Your details' },
  { id: 3, title: 'Location', description: 'Where are you from?' },
];

const countries = ['Pakistan', 'USA', 'UK', 'UAE', 'Canada', 'Australia', 'Saudi Arabia', 'Qatar', 'Kuwait', 'Other'];
const cities = ['Lahore', 'Karachi', 'Islamabad', 'Rawalpindi', 'Multan', 'Faisalabad', 'Peshawar', 'Quetta', 'Sialkot', 'Other'];

export default function RegisterPage() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
      first_name: '',
      last_name: '',
      gender: 'male',
      date_of_birth: '',
      marital_status: 'never_married',
      city: '',
      country: 'Pakistan',
      phone: '',
      terms: false,
    },
  });

  const nextStep = async () => {
    const fieldsToValidate: (keyof RegisterFormValues)[][] = [
      ['email', 'password', 'confirmPassword'],
      ['first_name', 'last_name', 'gender', 'date_of_birth', 'marital_status'],
      ['city', 'country', 'terms'],
    ];

    const fields = fieldsToValidate[currentStep - 1];
    const isValid = await form.trigger(fields as any);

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

      const { error } = await signUp(data.email, data.password);

      if (error) {
        toast.error('Registration Failed', {
          description: error.message || 'An error occurred during registration',
        });
      } else {
        // Create profile
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
          const { error: profileError } = await supabase.from('profiles').insert({
            id: user.id,
            email: data.email,
            first_name: data.first_name,
            last_name: data.last_name,
            gender: data.gender,
            date_of_birth: data.date_of_birth,
            marital_status: data.marital_status,
            city: data.city,
            country: data.country,
            phone: data.phone || null,
          });

          if (profileError) {
            console.error('Profile creation error:', profileError);
          }
        }

        toast.success('Account Created!', {
          description: 'Please check your email to verify your account',
        });
        router.push('/complete-profile');
      }
    } catch {
      toast.error('Registration Failed', {
        description: 'An unexpected error occurred',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-navy-600 via-navy-700 to-navy-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
        <div className="absolute top-20 right-20 w-64 h-64 bg-gold-500/20 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col justify-center px-16">
          <Link href="/" className="flex items-center gap-3 mb-12">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <Heart className="w-7 h-7 text-navy-800 fill-navy-800" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-semibold text-white">Marhaba</h1>
              <p className="text-sm text-gold-300">Marriage Organization</p>
            </div>
          </Link>

          <h2 className="font-display text-4xl font-semibold text-white mb-6 leading-tight">
            Start Your Journey to a <span className="text-gold-400">Blessed Union</span>
          </h2>

          <p className="text-gray-300 text-lg mb-8 max-w-md">
            Create your profile and start searching for your perfect life partner today.
          </p>

          <div className="space-y-4">
            {['Verified Profiles', 'Privacy Protected', 'Family-Oriented'].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                  <Check className="w-4 h-4 text-gold-400" />
                </div>
                <span className="text-gray-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50">
        <div className="w-full max-w-lg">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center">
              <Heart className="w-6 h-6 text-gold-400 fill-gold-400" />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-navy-800">Marhaba</h1>
              <p className="text-xs text-gray-500">Marriage Organization</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-8">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                      currentStep >= step.id
                        ? 'bg-navy-600 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                  </div>
                  <div className="mt-2 text-center hidden sm:block">
                    <p className={`text-sm font-medium ${currentStep >= step.id ? 'text-navy-800' : 'text-gray-400'}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-gray-400">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-12 sm:w-24 h-0.5 mx-2 ${currentStep > step.id ? 'bg-navy-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>

          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center pb-2">
              <CardTitle className="font-display text-2xl text-navy-800">
                {currentStep === 1 && 'Create Your Account'}
                {currentStep === 2 && 'Personal Information'}
                {currentStep === 3 && 'Location Details'}
              </CardTitle>
              <CardDescription>
                {currentStep === 1 && 'Enter your email and create a password'}
                {currentStep === 2 && 'Tell us about yourself'}
                {currentStep === 3 && 'Where are you located?'}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <Form {...form}>
                <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                  {/* Step 1 - Account */}
                  {currentStep === 1 && (
                    <>
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input {...field} type="email" placeholder="Enter your email" className="pl-10 h-12" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input {...field} type="password" placeholder="Create a password" className="pl-10 h-12" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Confirm Password</FormLabel>
                            <FormControl>
                              <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <Input {...field} type="password" placeholder="Confirm your password" className="pl-10 h-12" />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Step 2 - Personal */}
                  {currentStep === 2 && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="first_name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>First Name</FormLabel>
                              <FormControl>
                                <div className="relative">
                                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                  <Input {...field} placeholder="First name" className="pl-10 h-12" />
                                </div>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="last_name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Last Name</FormLabel>
                              <FormControl>
                                <Input {...field} placeholder="Last name" className="h-12" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Gender</FormLabel>
                            <FormControl>
                              <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="flex gap-6"
                              >
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="male" id="male" />
                                  <label htmlFor="male" className="text-sm font-medium cursor-pointer">
                                    Male (Groom)
                                  </label>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <RadioGroupItem value="female" id="female" />
                                  <label htmlFor="female" className="text-sm font-medium cursor-pointer">
                                    Female (Bride)
                                  </label>
                                </div>
                              </RadioGroup>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="date_of_birth"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date of Birth</FormLabel>
                            <FormControl>
                              <Input {...field} type="date" className="h-12" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="marital_status"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Marital Status</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select marital status" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="never_married">Never Married</SelectItem>
                                <SelectItem value="divorced">Divorced</SelectItem>
                                <SelectItem value="widowed">Widowed</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Step 3 - Location */}
                  {currentStep === 3 && (
                    <>
                      <FormField
                        control={form.control}
                        name="country"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Country</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select country" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {countries.map((c) => (
                                  <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>City</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select city" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {cities.map((c) => (
                                  <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number (Optional)</FormLabel>
                            <FormControl>
                              <Input {...field} type="tel" placeholder="+92 300 1234567" className="h-12" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="terms"
                        render={({ field }) => (
                          <FormItem>
                            <div className="flex items-start gap-2">
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                              />
                              <label className="text-sm text-gray-600 leading-snug">
                                I agree to the{' '}
                                <Link href="/terms" className="text-navy-600 hover:underline">Terms of Service</Link>
                                {' '}and{' '}
                                <Link href="/privacy" className="text-navy-600 hover:underline">Privacy Policy</Link>
                              </label>
                            </div>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex gap-4 pt-4">
                    {currentStep > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={prevStep}
                        className="flex-1 h-12 gap-2"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        Back
                      </Button>
                    )}
                    <Button
                      type="button"
                      onClick={nextStep}
                      className={`${currentStep === 1 ? 'w-full' : 'flex-1'} h-12 bg-navy-600 hover:bg-navy-700 text-white font-medium gap-2`}
                      disabled={isLoading}
                    >
                      {isLoading ? 'Creating Account...' : currentStep === 3 ? 'Create Account' : 'Continue'}
                      {!isLoading && <ArrowRight className="w-4 h-4" />}
                    </Button>
                  </div>
                </form>
              </Form>

              <p className="text-sm text-gray-600 text-center mt-6">
                Already have an account?{' '}
                <Link href="/login" className="text-navy-600 hover:text-navy-700 font-semibold">
                  Sign In
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
