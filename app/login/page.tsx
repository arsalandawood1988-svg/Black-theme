'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useAuth } from '@/lib/auth-context';
import { Heart, Mail, Lock, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    try {
      const { error } = await signIn(data.email, data.password);

      if (error) {
        toast.error('Login Failed', {
          description: error.message || 'Invalid email or password',
        });
      } else {
        toast.success('Welcome back to Marhaba Marriage!', {
          description: 'You have successfully signed in',
        });
        router.push('/dashboard');
      }
    } catch {
      toast.error('Login Failed', {
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">

      {/* LEFT SIDE (Branding) */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 relative overflow-hidden">

        <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />

        <div className="absolute top-20 right-20 w-72 h-72 bg-gold-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-navy-400/20 rounded-full blur-3xl" />

        <div className="relative z-10 flex flex-col justify-center px-16">

          <Link href="/" className="flex items-center gap-3 mb-12">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
              <Heart className="w-7 h-7 text-white fill-white" />
            </div>

            <div>
              <h1 className="font-display text-2xl font-semibold text-white">
                Marhaba Marriage
              </h1>
              <p className="text-sm text-gold-300">
                Trusted Matrimonial Platform
              </p>
            </div>
          </Link>

          <h2 className="font-display text-4xl font-semibold text-white mb-6 leading-tight">
            Find Your Perfect <br />
            <span className="text-gold-400">Life Partner</span>
          </h2>

          <p className="text-gray-300 text-lg mb-8 max-w-md">
            Join thousands of families who trust Marhaba Marriage to find their
            ideal life partner with respect, values, and trust.
          </p>

          <div className="flex items-center gap-8">
            <div>
              <p className="text-3xl font-bold text-white">10K+</p>
              <p className="text-gray-400 text-sm">Active Profiles</p>
            </div>

            <div className="w-px h-12 bg-navy-600" />

            <div>
              <p className="text-3xl font-bold text-white">3K+</p>
              <p className="text-gray-400 text-sm">Successful Matches</p>
            </div>

            <div className="w-px h-12 bg-navy-600" />

            <div>
              <p className="text-3xl font-bold text-white">5+</p>
              <p className="text-gray-400 text-sm">Years of Trust</p>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE (FORM) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">

        <div className="w-full max-w-md">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy-600 to-navy-800 flex items-center justify-center">
              <Heart className="w-6 h-6 text-gold-400 fill-gold-400" />
            </div>
            <div>
              <h1 className="font-semibold text-xl text-navy-800">
                Marhaba Marriage
              </h1>
              <p className="text-xs text-gray-500">
                Trusted Matrimonial Platform
              </p>
            </div>
          </div>

          <Card className="shadow-xl border-0">

            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-navy-800">
                Welcome Back
              </CardTitle>
              <CardDescription>
                Sign in to continue your journey
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

                  {/* Email */}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              {...field}
                              type="email"
                              placeholder="Enter email"
                              className="pl-10 h-12"
                              disabled={isLoading}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Password */}
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <Input
                              {...field}
                              type="password"
                              placeholder="Enter password"
                              className="pl-10 h-12"
                              disabled={isLoading}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    className="w-full h-12 bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Signing in...' : 'Sign In'}
                    {!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
                  </Button>
                </form>
              </Form>
            </CardContent>

            <CardFooter className="flex flex-col gap-4">

              <p className="text-sm text-gray-600">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="text-navy-700 font-semibold">
                  Register Free
                </Link>
              </p>

            </CardFooter>

          </Card>
        </div>
      </div>
    </div>
  );
}