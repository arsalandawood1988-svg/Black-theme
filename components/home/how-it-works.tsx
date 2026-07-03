'use client';

import { UserRoundPlus, Search, Heart, Users } from 'lucide-react';

const steps = [
  {
    icon: UserRoundPlus,
    title: 'Register Free',
    description: 'Create your profile with photos and details about yourself and your partner preferences.',
    step: '01',
  },
  {
    icon: Search,
    title: 'Search Profiles',
    description: 'Browse through verified profiles and use filters to find your ideal match.',
    step: '02',
  },
  {
    icon: Heart,
    title: 'Express Interest',
    description: 'Send interest requests to profiles you like and receive interests from others.',
    step: '03',
  },
  {
    icon: Users,
    title: 'Connect & Meet',
    description: 'Connect with your matches, chat, and plan meetings with family involvement.',
    step: '04',
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="heading-lg text-navy-800 mb-4">
            How It Works
          </h2>
          <div className="gold-divider mb-4" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find your life partner in 4 simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, index) => (
            <div key={index} className="relative text-center group">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-gold-300 to-gold-100" />
              )}

              {/* Icon */}
              <div className="relative inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-navy-50 to-navy-100 mb-6 group-hover:from-gold-50 group-hover:to-gold-100 transition-all duration-300">
                <item.icon className="w-12 h-12 text-navy-600 group-hover:text-gold-600 transition-colors" />
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold-500 text-navy-900 text-sm font-bold flex items-center justify-center">
                  {item.step}
                </span>
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-navy-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
