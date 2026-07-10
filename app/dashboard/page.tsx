'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  User,
  Heart,
  MessageSquare,
  Eye,
  Settings,
  Crown,
  BadgeCheck,
  Bell,
  BarChart3,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { supabase } from '@/lib/supabase/client';

export default function DashboardPage() {
  const router = useRouter();
  const { user, profile, loading: authLoading } = useAuth();

  const [matches, setMatches] = useState<any[]>([]);
  const [receivedInterests, setReceivedInterests] = useState<any[]>([]);
  const [sentInterests, setSentInterests] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔐 Auth protection
  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  // 📦 Load data
  useEffect(() => {
    if (user) fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      // Matches
      const { data: matchesData } = await supabase
        .from('profiles')
        .select('*')
        .neq('id', user?.id)
        .limit(6);

      setMatches(matchesData || []);

      // Interests (received)
      const { data: receivedData } = await supabase
        .from('interest_requests')
        .select('*')
        .eq('receiver_id', user?.id)
        .eq('status', 'pending')
        .limit(10);

      setReceivedInterests(receivedData || []);

      // Interests (sent)
      const { data: sentData } = await supabase
        .from('interest_requests')
        .select('*')
        .eq('sender_id', user?.id)
        .limit(10);

      setSentInterests(sentData || []);

      // Favorites
      const { data: favData } = await supabase
        .from('favorites')
        .select('*')
        .eq('user_id', user?.id)
        .limit(10);

      setFavorites(favData || []);
    } catch (err) {
      console.error('Dashboard error:', err);
    } finally {
      setLoading(false);
    }
  };

  // ⏳ Loading state
  if (authLoading || loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading dashboard...</p>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      <div className="pt-24 pb-16">
        <div className="container-custom">

          {/* Top Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card><CardContent className="p-4">Views: {profile?.profile_views || 0}</CardContent></Card>
            <Card><CardContent className="p-4">Received: {receivedInterests.length}</CardContent></Card>
            <Card><CardContent className="p-4">Sent: {sentInterests.length}</CardContent></Card>
            <Card><CardContent className="p-4">Favorites: {favorites.length}</CardContent></Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="matches">

            <TabsList className="mb-6">
              <TabsTrigger value="matches">Matches</TabsTrigger>
              <TabsTrigger value="interests">Interests</TabsTrigger>
              <TabsTrigger value="favorites">Favorites</TabsTrigger>
            </TabsList>

            {/* MATCHES */}
            <TabsContent value="matches">
              <div className="grid md:grid-cols-3 gap-4">
                {matches.map((m) => (
                  <Card key={m.id}>
                    <CardContent className="p-4 flex gap-3 items-center">
                      <Avatar>
                        <AvatarImage src={m.photo_url} />
                        <AvatarFallback>{m.first_name?.[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold">
                          {m.first_name} {m.last_name}
                        </p>
                        <p className="text-sm text-gray-500">{m.city}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* INTERESTS */}
            <TabsContent value="interests">
              <p className="text-gray-500">
                Interests section loaded ✔
              </p>
            </TabsContent>

            {/* FAVORITES */}
            <TabsContent value="favorites">
              <p className="text-gray-500">
                Favorites section loaded ✔
              </p>
            </TabsContent>

          </Tabs>

        </div>
      </div>

      <Footer />
    </main>
  );
}