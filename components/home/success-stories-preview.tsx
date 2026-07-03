'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, Calendar, MapPin } from 'lucide-react';

const successStories = [
  {
    id: '1',
    groomName: 'Ahmed',
    brideName: 'Sara',
    photo: 'https://images.pexels.com/photos/301660/pexels-photo-301660.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'We met through Marhaba in 2023 and knew from the first conversation that we were meant for each other. Thank you Marhaba for bringing us together!',
    location: 'Lahore',
    date: 'March 2024',
  },
  {
    id: '2',
    groomName: 'Imran',
    brideName: 'Fatima',
    photo: 'https://images.pexels.com/photos/1024996/pexels-photo-1024996.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'After searching for years, I found my soulmate here. The verification process gave my family confidence. Highly recommended!',
    location: 'Karachi',
    date: 'January 2024',
  },
  {
    id: '3',
    groomName: 'Bilal',
    brideName: 'Ayesha',
    photo: 'https://images.pexels.com/photos/1722960/pexels-photo-1722960.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'Marhaba made finding a match so easy. The detailed profiles helped us find exactly what we were looking for. Forever grateful!',
    location: 'Islamabad',
    date: 'December 2023',
  },
];

export function SuccessStoriesPreview() {
  return (
    <section className="section-padding bg-navy-800 relative overflow-hidden">
      {/* Pattern Background */}
      <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-navy-400/20 rounded-full blur-2xl" />

      <div className="relative container-custom">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="bg-gold-500/20 text-gold-300 border-gold-500/30 mb-4">
            Success Stories
          </Badge>
          <h2 className="heading-lg text-white mb-4">
            Happy Couples, Happy Marriages
          </h2>
          <div className="w-16 h-1 bg-gold-500 rounded-full mx-auto mb-4" />
          <p className="text-gray-300 max-w-2xl mx-auto">
            Real stories from real couples who found their life partner through Marhaba
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {successStories.map((story) => (
            <Card key={story.id} className="bg-white/10 backdrop-blur-sm border-white/10 hover:bg-white/15 transition-colors overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={story.photo}
                  alt={`${story.groomName} & ${story.brideName}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-gold-400 fill-gold-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {story.groomName} & {story.brideName}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {story.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {story.date}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed italic">
                  &quot;{story.story}&quot;
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/success-stories">
            <Button size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-8">
              Read More Success Stories
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
