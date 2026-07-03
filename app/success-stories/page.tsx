import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Heart, MapPin, Calendar, Quote } from 'lucide-react';
import Image from 'next/image';

const successStories = [
  {
    id: 1,
    groomName: 'Ahmed',
    brideName: 'Sara',
    couplePhoto: 'https://images.pexels.com/photos/301660/pexels-photo-301660.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'We met through Marhaba in 2023 and knew from the first conversation that we were meant for each other. What started as a simple interest request turned into endless conversations, family meetings, and finally, a beautiful wedding. Thank you Marhaba for bringing us together!',
    location: 'Lahore',
    weddingDate: 'March 2024',
    quote: 'Found my soulmate!',
  },
  {
    id: 2,
    groomName: 'Imran',
    brideName: 'Fatima',
    couplePhoto: 'https://images.pexels.com/photos/1024996/pexels-photo-1024996.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'After trying multiple platforms for over 2 years, I finally found my soulmate on Marhaba. The verified profiles feature gave my family confidence, and the detailed matching system helped us find someone who shares our values. We got married in a beautiful ceremony and are forever grateful.',
    location: 'Karachi',
    weddingDate: 'January 2024',
    quote: 'Best decision ever!',
  },
  {
    id: 3,
    groomName: 'Bilal',
    brideName: 'Ayesha',
    couplePhoto: 'https://images.pexels.com/photos/1722960/pexels-photo-1722960.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'Marhaba made finding a match so easy! The detailed profiles helped us find exactly what we were looking for. We appreciated the privacy controls and how family-oriented the platform is. Our wedding was a dream come true!',
    location: 'Islamabad',
    weddingDate: 'December 2023',
    quote: 'Thank you Marhaba!',
  },
  {
    id: 4,
    groomName: 'Hassan',
    brideName: 'Zainab',
    couplePhoto: 'https://images.pexels.com/photos/2958328/pexels-photo-2958328.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'Being a doctor with a busy schedule, I was worried about finding time to search for a partner. Marhaba made it so convenient! I connected with Zainab, who is also in the medical field, and we understood each other perfectly. Our families met, and the rest is history!',
    location: 'Faisalabad',
    weddingDate: 'November 2023',
    quote: 'Perfect match found!',
  },
  {
    id: 5,
    groomName: 'Usman',
    brideName: 'Hina',
    couplePhoto: 'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'I was looking for someone who shared my love for travel and adventure. When I saw Hina\'s profile mentioning her bucket list of places to visit, I knew I had found my travel partner for life. We\'ve already started our honeymoon journey around the world!',
    location: 'Multan',
    weddingDate: 'October 2023',
    quote: 'Adventure partners for life!',
  },
  {
    id: 6,
    groomName: 'Ali',
    brideName: 'Mehwish',
    couplePhoto: 'https://images.pexels.com/photos/2379574/pexels-photo-2379574.jpeg?auto=compress&cs=tinysrgb&w=800',
    story: 'As an overseas Pakistani living in the UK, finding a partner from back home was challenging. Marhaba connected me with Mehwish, who was also looking for someone settled abroad. The connection was instant, and despite the distance, we made it work. Now we are happily married and building our life together in London.',
    location: 'London/Lahore',
    weddingDate: 'August 2023',
    quote: 'Distance couldn\'t separate us!',
  },
];

const stats = [
  { value: '8000+', label: 'Successful Marriages' },
  { value: '95%', label: 'Satisfaction Rate' },
  { value: '50+', label: 'Countries' },
  { value: '15+', label: 'Years of Trust' },
];

export default function SuccessStoriesPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 bg-gradient-to-br from-navy-600 via-navy-700 to-navy-800">
        <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="relative container-custom text-center">
          <Badge className="bg-gold-500/20 text-gold-300 border-gold-500/30 mb-6">
            <Heart className="w-4 h-4 fill-gold-400 mr-1" />
            Success Stories
          </Badge>
          <h1 className="heading-xl text-white mb-6">
            Love Stories That <span className="text-gold-400">Inspire</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Real couples who found their soulmates through Marhaba Marriage Organization
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl md:text-4xl font-display font-bold text-navy-800">{stat.value}</p>
                <p className="text-gray-600 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {successStories.map((story) => (
              <Card key={story.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={story.couplePhoto}
                    alt={`${story.groomName} & ${story.brideName}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-6">
                  {/* Quote */}
                  <div className="flex items-center gap-2 mb-4">
                    <Quote className="w-5 h-5 text-gold-500" />
                    <span className="font-display text-lg text-gold-600 italic">{story.quote}</span>
                  </div>

                  {/* Names */}
                  <h3 className="font-display text-xl font-semibold text-navy-800 mb-2">
                    {story.groomName} & {story.brideName}
                  </h3>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {story.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {story.weddingDate}
                    </span>
                  </div>

                  {/* Story */}
                  <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">
                    {story.story}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story CTA */}
      <section className="py-16 bg-navy-700">
        <div className="container-custom text-center">
          <h2 className="font-display text-2xl font-semibold text-white mb-4">
            Have a Success Story to Share?
          </h2>
          <p className="text-gray-300 mb-6">
            We would love to hear how Marhaba helped you find your life partner
          </p>
          <a
            href="mailto:stories@marhaba.com"
            className="inline-block bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Share Your Story
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
