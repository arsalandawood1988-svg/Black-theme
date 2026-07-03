'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { UserRoundPlus } from 'lucide-react';

export function CTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-navy-600 via-navy-700 to-navy-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative container-custom text-center">
        <h2 className="heading-lg text-white mb-4">
          Ready to Find Your Life Partner?
        </h2>
        <p className="text-gray-300 max-w-xl mx-auto mb-8">
          Join Marhaba today and start your journey towards finding the perfect match for a blessed marriage.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/register">
            <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-8 h-14 text-base gap-2 shadow-gold">
              <UserRoundPlus className="w-5 h-5" />
              Register Free Today
            </Button>
          </Link>
          <Link href="/search">
            <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 h-14 text-base">
              Browse Profiles
            </Button>
          </Link>
        </div>
        <p className="text-gray-400 text-sm mt-6">
          Trusted by thousands of families worldwide
        </p>
      </div>
    </section>
  );
}
