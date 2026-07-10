'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, UserRoundPlus, Heart } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-800/90 to-navy-900/80" />
        <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold-500/20 border border-gold-500/30 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
            <span className="text-gold-300 text-sm font-medium">Marhaba Marriage Organization | Trusted Matrimonial Service</span>
          </div>

          {/* Heading */}
          <h1 className="heading-xl text-white mb-6">
            Find Your <span className="text-gradient">Perfect</span> Life Partner
          </h1>

          <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-2xl">
            Marhaba Marriage Organizations helps you find a respectful and compatible life partner according to your values and traditions.
            Start your journey towards a happy and blessed marriage today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-12">
            <Link href="/register">
              <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-8 h-14 text-base gap-2 shadow-gold">
                <UserRoundPlus className="w-5 h-5" />
                Register Free
              </Button>
            </Link>
            <Link href="/search">
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 h-14 text-base gap-2">
                <Search className="w-5 h-5" />
                Search Profiles
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-lg">
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-white">25K+</p>
              <p className="text-gray-400 text-sm mt-1">Active Profiles</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-white">8K+</p>
              <p className="text-gray-400 text-sm mt-1">Successful Matches</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-white">15+</p>
              <p className="text-gray-400 text-sm mt-1">Years of Trust</p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      <div className="absolute top-20 right-10 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-20 w-32 h-32 bg-navy-400/20 rounded-full blur-2xl" />
    </section>
  );
}
