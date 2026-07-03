'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  MapPin, Briefcase, GraduationCap, BadgeCheck, Crown, Heart,
  Calendar, Ruler, Globe, Mail, Phone, User, Users, Building, Wallet
} from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth-context';

interface ProfileDetail {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  gender: 'male' | 'female';
  date_of_birth: string;
  phone: string | null;
  photo_url: string | null;
  marital_status: string | null;
  education: string | null;
  profession: string | null;
  income_range: string | null;
  height_cm: number | null;
  weight_kg: number | null;
  city: string;
  country: string;
  nationality: string;
  religion: string;
  sect: string | null;
  mother_tongue: string | null;
  about_me: string | null;
  partner_preference: string | null;
  family_details: string | null;
  is_verified: boolean;
  is_premium: boolean;
  profile_views: number;
  created_at: string;
}

function calculateAge(dob: string): number {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export default function ProfileDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [interestSent, setInterestSent] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, [params.id]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', params.id)
        .single();

      if (error) throw error;
      setProfile(data);

      // Increment profile views
      await supabase
        .from('profiles')
        .update({ profile_views: (data.profile_views || 0) + 1 })
        .eq('id', params.id);

      // Check if favorite
      if (user) {
        const { data: favData } = await supabase
          .from('favorites')
          .select('id')
          .eq('user_id', user.id)
          .eq('favorite_profile_id', params.id)
          .single();
        setIsFavorite(!!favData);

        // Check if interest sent
        const { data: interestData } = await supabase
          .from('interest_requests')
          .select('id')
          .eq('sender_id', user.id)
          .eq('receiver_id', params.id)
          .single();
        setInterestSent(!!interestData);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    if (isFavorite) {
      await supabase
        .from('favorites')
        .delete()
        .match({ user_id: user.id, favorite_profile_id: params.id });
      setIsFavorite(false);
    } else {
      await supabase
        .from('favorites')
        .insert({ user_id: user.id, favorite_profile_id: params.id });
      setIsFavorite(true);
    }
  };

  const sendInterest = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    await supabase
      .from('interest_requests')
      .insert({ sender_id: user.id, receiver_id: params.id });
    setInterestSent(true);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-50 pt-24">
        <div className="container-custom py-8">
          <div className="animate-pulse">
            <div className="bg-gray-200 h-96 rounded-xl" />
          </div>
        </div>
      </main>
    );
  }

  if (!profile) {
    return (
      <main className="min-h-screen bg-gray-50 pt-24">
        <Header />
        <div className="container-custom py-16 text-center">
          <h1 className="font-display text-2xl text-navy-800 mb-4">Profile Not Found</h1>
          <p className="text-gray-600 mb-6">This profile does not exist or has been deactivated.</p>
          <Link href="/search">
            <Button className="bg-navy-600 hover:bg-navy-700">Browse Profiles</Button>
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const profileImage = profile.photo_url || (profile.gender === 'male'
    ? 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=600'
    : 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=600');

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-24 pb-12">
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="md:flex">
              {/* Photo */}
              <div className="md:w-2/5 relative">
                <div className="aspect-[3/4] md:aspect-auto md:h-full">
                  <img
                    src={profileImage}
                    alt={`${profile.first_name} ${profile.last_name}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {profile.is_premium && (
                    <Badge className="bg-gold-500 text-navy-900 gap-1">
                      <Crown className="w-3 h-3" />
                      Premium
                    </Badge>
                  )}
                  {profile.is_verified && (
                    <Badge className="bg-green-500 text-white gap-1">
                      <BadgeCheck className="w-3 h-3" />
                      Verified
                    </Badge>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="md:w-3/5 p-6 md:p-10">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="font-display text-3xl md:text-4xl font-semibold text-navy-800 mb-2">
                      {profile.first_name} {profile.last_name}
                    </h1>
                    <div className="flex flex-wrap items-center gap-3 text-gray-600">
                      <span className="text-lg">{calculateAge(profile.date_of_birth)} years</span>
                      <span className="w-1 h-1 rounded-full bg-gray-400" />
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {profile.city}, {profile.country}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant={isFavorite ? 'default' : 'outline'}
                    size="icon"
                    className={isFavorite ? 'bg-red-500 hover:bg-red-600' : ''}
                    onClick={toggleFavorite}
                  >
                    <Heart className={`w-5 h-5 ${isFavorite ? 'fill-white' : ''}`} />
                  </Button>
                </div>

                {/* Quick Info */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  {profile.profession && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Briefcase className="w-5 h-5 text-gold-500" />
                      <span>{profile.profession}</span>
                    </div>
                  )}
                  {profile.education && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <GraduationCap className="w-5 h-5 text-gold-500" />
                      <span>{profile.education}</span>
                    </div>
                  )}
                  {profile.height_cm && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Ruler className="w-5 h-5 text-gold-500" />
                      <span>{profile.height_cm} cm</span>
                    </div>
                  )}
                  {profile.marital_status && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <User className="w-5 h-5 text-gold-500" />
                      <span className="capitalize">{profile.marital_status.replace('_', ' ')}</span>
                    </div>
                  )}
                  {profile.religion && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-5 h-5 text-gold-500" />
                      <span>{profile.religion}</span>
                    </div>
                  )}
                  {profile.mother_tongue && (
                    <div className="flex items-center gap-2 text-gray-600">
                      <Globe className="w-5 h-5 text-gold-500" />
                      <span>{profile.mother_tongue}</span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <Button
                    onClick={sendInterest}
                    disabled={interestSent}
                    className={`h-12 px-8 ${interestSent ? 'bg-green-500' : 'bg-navy-600 hover:bg-navy-700'}`}
                  >
                    {interestSent ? 'Interest Sent' : 'Send Interest'}
                  </Button>
                  {!user && (
                    <Link href="/register">
                      <Button variant="outline" className="h-12 px-8">
                        Register to Connect
                      </Button>
                    </Link>
                  )}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-6 mt-8 pt-6 border-t">
                  <div className="text-center">
                    <p className="text-2xl font-display font-bold text-navy-800">{profile.profile_views}</p>
                    <p className="text-sm text-gray-500">Profile Views</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-display font-bold text-navy-800">
                      {Math.floor((Date.now() - new Date(profile.created_at).getTime()) / (1000 * 60 * 60 * 24))}
                    </p>
                    <p className="text-sm text-gray-500">Days Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="pb-16">
        <div className="container-custom">
          <Tabs defaultValue="about" className="space-y-6">
            <TabsList className="bg-white rounded-lg p-1 shadow">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="family">Family</TabsTrigger>
              <TabsTrigger value="preference">Partner Preference</TabsTrigger>
            </TabsList>

            <TabsContent value="about">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-xl text-navy-800">About Me</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {profile.about_me ? (
                    <p className="text-gray-700 leading-relaxed">{profile.about_me}</p>
                  ) : (
                    <p className="text-gray-500 italic">No description provided yet.</p>
                  )}

                  <Separator />

                  {/* Basic Information */}
                  <div>
                    <h4 className="font-semibold text-navy-800 mb-4">Basic Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-sm text-gray-500">Date of Birth</p>
                          <p className="font-medium text-gray-800">
                            {new Date(profile.date_of_birth).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Ruler className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-sm text-gray-500">Height</p>
                          <p className="font-medium text-gray-800">
                            {profile.height_cm ? `${profile.height_cm} cm` : 'Not specified'}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Briefcase className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-sm text-gray-500">Profession</p>
                          <p className="font-medium text-gray-800">{profile.profession || 'Not specified'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <GraduationCap className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-sm text-gray-500">Education</p>
                          <p className="font-medium text-gray-800">{profile.education || 'Not specified'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Wallet className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-sm text-gray-500">Income</p>
                          <p className="font-medium text-gray-800">{profile.income_range || 'Not specified'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Globe className="w-5 h-5 text-gold-500" />
                        <div>
                          <p className="text-sm text-gray-500">Nationality</p>
                          <p className="font-medium text-gray-800">{profile.nationality}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="family">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-xl text-navy-800">Family Details</CardTitle>
                </CardHeader>
                <CardContent>
                  {profile.family_details ? (
                    <p className="text-gray-700 leading-relaxed">{profile.family_details}</p>
                  ) : (
                    <p className="text-gray-500 italic">Family details not provided yet.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="preference">
              <Card>
                <CardHeader>
                  <CardTitle className="font-display text-xl text-navy-800">Partner Preferences</CardTitle>
                </CardHeader>
                <CardContent>
                  {profile.partner_preference ? (
                    <p className="text-gray-700 leading-relaxed">{profile.partner_preference}</p>
                  ) : (
                    <p className="text-gray-500 italic">Partner preferences not specified yet.</p>
                  )}

                  <Separator className="my-6" />

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Preferred Age</p>
                      <p className="font-medium text-gray-800">Not specified</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Preferred Height</p>
                      <p className="font-medium text-gray-800">Not specified</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Preferred Education</p>
                      <p className="font-medium text-gray-800">Not specified</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </main>
  );
}
