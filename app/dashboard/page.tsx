'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  User, Heart, MessageSquare, Eye, Settings, Crown,
  BadgeCheck, Bell, BarChart3, ChevronRight, MapPin, Briefcase
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase/client';

interface Match {
  id: string;
  first_name: string;
  last_name: string;
  photo_url: string | null;
  city: string;
  date_of_birth: string;
  gender: 'male' | 'female';
  profession: string | null;
  is_premium: boolean;
  is_verified: boolean;
}

interface Interest {
  id: string;
  created_at: string;
  profiles: {
    id: string;
    first_name: string;
    last_name: string;
    photo_url: string | null;
    city: string;
    date_of_birth: string;
    gender: 'male' | 'female';
    profession: string | null;
  };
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

export default function DashboardPage() {
  const router = useRouter();
  const { user, profile, loading: authLoading } = useAuth();
  const [matches, setMatches] = useState<Match[]>([]);
  const [receivedInterests, setReceivedInterests] = useState<Interest[]>([]);
  const [sentInterests, setSentInterests] = useState<Interest[]>([]);
  const [favorites, setFavorites] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      // Fetch recommended matches
      const { data: matchesData } = await supabase
        .from('profiles')
        .select('*')
        .neq('id', user!.id)
        .eq('gender', profile?.gender === 'male' ? 'female' : 'male')
        .eq('is_visible', true)
        .limit(6);

      setMatches(matchesData || []);

      // Fetch received interests
      const { data: receivedData } = await supabase
        .from('interest_requests')
        .select('id, created_at, profiles!interest_requests_sender_id_fkey(*)')
        .eq('receiver_id', user!.id)
        .eq('status', 'pending')
        .limit(10);

      setReceivedInterests((receivedData as unknown as Interest[]) || []);

      // Fetch sent interests
      const { data: sentData } = await supabase
        .from('interest_requests')
        .select('id, created_at, profiles!interest_requests_receiver_id_fkey(*)')
        .eq('sender_id', user!.id)
        .limit(10);

      setSentInterests((sentData as unknown as Interest[]) || []);

      // Fetch favorites
      const { data: favData } = await supabase
        .from('favorites')
        .select('profiles!favorites_favorite_profile_id_fkey(*)')
        .eq('user_id', user!.id)
        .limit(10);

      setFavorites((favData as unknown as { profiles: Match }[])?.map((f) => f.profiles) || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-gray-50 pt-24">
        <div className="container-custom py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-12 bg-gray-200 rounded w-1/4" />
            <div className="h-64 bg-gray-200 rounded" />
          </div>
        </div>
      </main>
    );
  }

  if (!user || !profile) return null;

  const stats = [
    { label: 'Profile Views', value: profile.profile_views || 0, icon: Eye },
    { label: 'Interests Received', value: receivedInterests.length, icon: Heart },
    { label: 'Interests Sent', value: sentInterests.length, icon: MessageSquare },
    { label: 'Favorites', value: favorites.length, icon: Heart },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-24 pb-16">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <Card className="sticky top-28">
                <CardContent className="p-6">
                  {/* Profile Card */}
                  <div className="text-center mb-6">
                    <Avatar className="w-24 h-24 mx-auto mb-4">
                      <AvatarImage src={profile.photo_url || undefined} />
                      <AvatarFallback className="bg-navy-100 text-navy-600 text-2xl">
                        {profile.first_name[0]}{profile.last_name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="font-display text-lg font-semibold text-navy-800">
                      {profile.first_name} {profile.last_name}
                    </h3>
                    <p className="text-sm text-gray-500">{profile.city}</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                      {profile.is_premium && (
                        <Badge className="bg-gold-500 text-navy-900 text-xs gap-1">
                          <Crown className="w-3 h-3" />
                          Premium
                        </Badge>
                      )}
                      {profile.is_verified && (
                        <Badge className="bg-green-500 text-white text-xs gap-1">
                          <BadgeCheck className="w-3 h-3" />
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Sidebar Navigation */}
                  <nav className="space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2 rounded-lg bg-navy-50 text-navy-700">
                      <BarChart3 className="w-5 h-5" />
                      <span className="font-medium">Dashboard</span>
                    </Link>
                    <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
                      <User className="w-5 h-5" />
                      <span>My Profile</span>
                    </Link>
                    <Link href="/dashboard/interests" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
                      <Heart className="w-5 h-5" />
                      <span>Interests</span>
                    </Link>
                    <Link href="/dashboard/favorites" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
                      <Heart className="w-5 h-5" />
                      <span>Favorites</span>
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2 rounded-lg text-gray-600 hover:bg-gray-50">
                      <Settings className="w-5 h-5" />
                      <span>Settings</span>
                    </Link>
                  </nav>

                  {/* Upgrade CTA */}
                  {!profile.is_premium && (
                    <div className="mt-6 pt-6 border-t">
                      <div className="bg-gradient-to-br from-gold-50 to-gold-100 rounded-lg p-4 text-center">
                        <Crown className="w-8 h-8 text-gold-600 mx-auto mb-2" />
                        <p className="font-semibold text-navy-800 mb-1">Upgrade to Premium</p>
                        <p className="text-xs text-gray-600 mb-3">Get more visibility & features</p>
                        <Link href="/membership">
                          <Button size="sm" className="w-full bg-gold-500 hover:bg-gold-600 text-navy-900">
                            View Plans
                          </Button>
                        </Link>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {stats.map((stat) => (
                  <Card key={stat.label}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-navy-50 flex items-center justify-center">
                          <stat.icon className="w-5 h-5 text-navy-600" />
                        </div>
                        <div>
                          <p className="text-2xl font-display font-bold text-navy-800">{stat.value}</p>
                          <p className="text-xs text-gray-500">{stat.label}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Profile Completion Alert */}
              {(!profile.about_me || !profile.photo_url) && (
                <Card className="mb-8 border-gold-200 bg-gold-50">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-gold-600" />
                      <div>
                        <p className="font-medium text-navy-800">Complete your profile</p>
                        <p className="text-sm text-gray-600">Add more details to get better matches</p>
                      </div>
                    </div>
                    <Link href="/complete-profile">
                      <Button size="sm">Complete Now</Button>
                    </Link>
                  </CardContent>
                </Card>
              )}

              <Tabs defaultValue="matches">
                <TabsList className="bg-white rounded-lg p-1 shadow mb-6">
                  <TabsTrigger value="matches">Matches</TabsTrigger>
                  <TabsTrigger value="interests">Interests</TabsTrigger>
                  <TabsTrigger value="favorites">Favorites</TabsTrigger>
                </TabsList>

                <TabsContent value="matches">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-xl font-semibold text-navy-800">Recommended Matches</h2>
                    <Link href="/search">
                      <Button variant="link" className="text-navy-600">
                        View All <ChevronRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {matches.map((match) => (
                      <Link key={match.id} href={`/profile/${match.id}`}>
                        <Card className="card-hover cursor-pointer">
                          <CardContent className="p-4 flex items-center gap-4">
                            <Avatar className="w-16 h-16">
                              <AvatarImage src={match.photo_url || undefined} />
                              <AvatarFallback className="bg-navy-100 text-navy-600">
                                {match.first_name[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-semibold text-navy-800">
                                  {match.first_name} {match.last_name[0]}.
                                </h4>
                                {match.is_verified && <BadgeCheck className="w-4 h-4 text-green-500" />}
                              </div>
                              <p className="text-sm text-gray-600">{calculateAge(match.date_of_birth)} years</p>
                              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                <MapPin className="w-3 h-3" />
                                {match.city}
                              </div>
                            </div>
                            {match.is_premium && (
                              <Crown className="w-4 h-4 text-gold-500" />
                            )}
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="interests">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Received */}
                    <div>
                      <h3 className="font-semibold text-navy-800 mb-4">Received Interests ({receivedInterests.length})</h3>
                      <div className="space-y-3">
                        {receivedInterests.length === 0 ? (
                          <p className="text-gray-500 text-sm">No pending interests</p>
                        ) : (
                          receivedInterests.map((interest) => (
                            <Card key={interest.id}>
                              <CardContent className="p-4 flex items-center justify-between">
                                <Link href={`/profile/${interest.profiles.id}`} className="flex items-center gap-3">
                                  <Avatar>
                                    <AvatarImage src={interest.profiles.photo_url || undefined} />
                                    <AvatarFallback>{interest.profiles.first_name[0]}</AvatarFallback>
                                  </Avatar>
                                  <div>
                                    <p className="font-medium text-navy-800">
                                      {interest.profiles.first_name} {interest.profiles.last_name[0]}.
                                    </p>
                                    <p className="text-xs text-gray-500">{interest.profiles.city}</p>
                                  </div>
                                </Link>
                                <div className="flex gap-2">
                                  <Button size="sm" className="bg-green-500 hover:bg-green-600">Accept</Button>
                                  <Button size="sm" variant="outline">Decline</Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Sent */}
                    <div>
                      <h3 className="font-semibold text-navy-800 mb-4">Sent Interests ({sentInterests.length})</h3>
                      <div className="space-y-3">
                        {sentInterests.length === 0 ? (
                          <p className="text-gray-500 text-sm">No interests sent yet</p>
                        ) : (
                          sentInterests.map((interest) => (
                            <Card key={interest.id}>
                              <CardContent className="p-4 flex items-center gap-3">
                                <Avatar>
                                  <AvatarImage src={interest.profiles.photo_url || undefined} />
                                  <AvatarFallback>{interest.profiles.first_name[0]}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-medium text-navy-800">
                                    {interest.profiles.first_name} {interest.profiles.last_name[0]}.
                                  </p>
                                  <p className="text-xs text-gray-500">{interest.profiles.city}</p>
                                </div>
                                <Badge variant="secondary" className="ml-auto">Pending</Badge>
                              </CardContent>
                            </Card>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="favorites">
                  <h3 className="font-semibold text-navy-800 mb-4">Your Favorites ({favorites.length})</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.length === 0 ? (
                      <p className="text-gray-500 col-span-full">No favorites yet. Start exploring profiles!</p>
                    ) : (
                      favorites.map((fav) => (
                        <Link key={fav.id} href={`/profile/${fav.id}`}>
                          <Card className="card-hover cursor-pointer">
                            <CardContent className="p-4 flex items-center gap-4">
                              <Avatar className="w-16 h-16">
                                <AvatarImage src={fav.photo_url || undefined} />
                                <AvatarFallback>{fav.first_name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <h4 className="font-semibold text-navy-800">
                                  {fav.first_name} {fav.last_name[0]}.
                                </h4>
                                <p className="text-sm text-gray-600">{calculateAge(fav.date_of_birth)} years</p>
                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                  <MapPin className="w-3 h-3" />
                                  {fav.city}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
