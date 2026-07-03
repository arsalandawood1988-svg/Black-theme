'use client';

import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, MapPin, Briefcase, GraduationCap, BadgeCheck, Crown } from 'lucide-react';

interface FeaturedProfile {
  id: string;
  name: string;
  age: number;
  city: string;
  profession: string;
  education: string;
  photo: string;
  gender: 'male' | 'female';
  isVerified: boolean;
  isPremium: boolean;
}

const featuredProfiles: FeaturedProfile[] = [
  {
    id: '1',
    name: 'Ahmed Khan',
    age: 28,
    city: 'Lahore',
    profession: 'Software Engineer',
    education: 'M.S Computer Science',
    photo: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
    gender: 'male',
    isVerified: true,
    isPremium: true,
  },
  {
    id: '2',
    name: 'Fatima Malik',
    age: 25,
    city: 'Karachi',
    profession: 'Doctor',
    education: 'MBBS',
    photo: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
    gender: 'female',
    isVerified: true,
    isPremium: true,
  },
  {
    id: '3',
    name: 'Ali Raza',
    age: 30,
    city: 'Islamabad',
    profession: 'Business Owner',
    education: 'MBA',
    photo: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    gender: 'male',
    isVerified: true,
    isPremium: false,
  },
  {
    id: '4',
    name: 'Ayesha Hassan',
    age: 27,
    city: 'Lahore',
    profession: 'Teacher',
    education: 'M.A English',
    photo: 'https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=400',
    gender: 'female',
    isVerified: true,
    isPremium: true,
  },
  {
    id: '5',
    name: 'Hassan Sheikh',
    age: 32,
    city: 'Multan',
    profession: 'Chartered Accountant',
    education: 'CA, ACCA',
    photo: 'https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=400',
    gender: 'male',
    isVerified: true,
    isPremium: false,
  },
  {
    id: '6',
    name: 'Zara Ali',
    age: 24,
    city: 'Faisalabad',
    profession: 'Lecturer',
    education: 'M.Sc Mathematics',
    photo: 'https://images.pexels.com/photos/3764014/pexels-photo-3764014.jpeg?auto=compress&cs=tinysrgb&w=400',
    gender: 'female',
    isVerified: false,
    isPremium: true,
  },
];

export function FeaturedProfiles() {
  return (
    <section className="section-padding bg-gray-50">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="bg-gold-100 text-gold-700 mb-4">
            Featured Profiles
          </Badge>
          <h2 className="heading-lg text-navy-800 mb-4">
            Meet Our Featured Members
          </h2>
          <div className="gold-divider mb-4" />
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our verified and premium profiles. Start your journey to finding the perfect match.
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {featuredProfiles.map((profile) => (
            <Link key={profile.id} href={`/profile/${profile.id}`}>
              <Card className="card-hover overflow-hidden border-0 shadow-md hover:shadow-xl cursor-pointer group">
                <div className="relative">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      src={profile.photo}
                      alt={profile.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    {profile.isPremium && (
                      <div className="bg-gold-500 text-navy-900 px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium">
                        <Crown className="w-3 h-3" />
                        Premium
                      </div>
                    )}
                  </div>
                  <div className="absolute top-4 right-4">
                    {profile.isVerified && (
                      <div className="bg-green-500 text-white p-1.5 rounded-full">
                        <BadgeCheck className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-navy-800">
                        {profile.name}
                      </h3>
                      <p className="text-navy-600 text-sm">{profile.age} years</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-red-500"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <Heart className="w-5 h-5" />
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-gold-500" />
                      <span>{profile.city}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Briefcase className="w-4 h-4 text-gold-500" />
                      <span>{profile.profession}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <GraduationCap className="w-4 h-4 text-gold-500" />
                      <span>{profile.education}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/search">
            <Button size="lg" variant="outline" className="border-navy-500 text-navy-600 hover:bg-navy-50 px-8">
              View All Profiles
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
