'use client';

import { Shield, BadgeCheck, Users, Clock, Lock, Award } from 'lucide-react';

const features = [
  {
    icon: BadgeCheck,
    title: 'Verified Profiles',
    description: 'All profiles are manually verified by our team to ensure authenticity and trust.',
  },
  {
    icon: Shield,
    title: 'Privacy Protected',
    description: 'Your personal information is secure with us. Share only what you want.',
  },
  {
    icon: Users,
    title: 'Family-Oriented',
    description: 'We encourage family involvement in the matchmaking process.',
  },
  {
    icon: Clock,
    title: '15+ Years Experience',
    description: 'Over a decade of expertise in Pakistani matrimonial services.',
  },
  {
    icon: Lock,
    title: 'Safe & Secure',
    description: 'Advanced security measures to protect your data and privacy.',
  },
  {
    icon: Award,
    title: 'Premium Service',
    description: 'Dedicated support team to assist you throughout your journey.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="heading-lg text-navy-800 mb-4">
              Why Choose Marhaba?
            </h2>
            <div className="gold-divider mb-6" />
            <p className="text-gray-600 mb-8">
              We are committed to helping you find a life partner who shares your values, religion, and life goals. Our platform is built on trust, privacy, and cultural values.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-navy-50 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-navy-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy-800 mb-1">{feature.title}</h3>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Happy couple"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gold-500/20 rounded-full" />
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-navy-100 rounded-full -z-10" />
            {/* Stats Card */}
            <div className="absolute -bottom-8 right-8 bg-white rounded-xl shadow-xl p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gold-100 flex items-center justify-center">
                  <Users className="w-7 h-7 text-gold-600" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-navy-800">8000+</p>
                  <p className="text-sm text-gray-600">Happy Marriages</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
