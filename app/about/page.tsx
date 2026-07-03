import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, BadgeCheck, Users, Clock, Heart, Award, Target, Globe } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Family Values',
    description: 'We prioritize family involvement and traditional values in the matchmaking process.',
  },
  {
    icon: Shield,
    title: 'Trust & Safety',
    description: 'Your privacy and security are our top priority. All profiles undergo verification.',
  },
  {
    icon: BadgeCheck,
    title: 'Quality Profiles',
    description: 'We maintain high standards by manually reviewing and verifying each profile.',
  },
  {
    icon: Users,
    title: 'Community Focus',
    description: 'We serve the Pakistani and South Asian community with cultural understanding.',
  },
];

const timeline = [
  { year: '2009', title: 'Founded', description: 'Marhaba Marriage Organization was established in Lahore with a vision to help families find suitable matches.' },
  { year: '2012', title: 'Digital Launch', description: 'Launched our online platform to reach more families across Pakistan and abroad.' },
  { year: '2015', title: 'First 1000 Weddings', description: 'Celebrated our milestone of helping 1000 couples tie the knot successfully.' },
  { year: '2018', title: 'International Expansion', description: 'Expanded services to Pakistani communities in the UK, USA, UAE, and Canada.' },
  { year: '2024', title: '15 Years & Growing', description: 'Over 8000 successful marriages and continuing to serve families worldwide.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-20 bg-gradient-to-br from-navy-600 via-navy-700 to-navy-800">
        <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="relative container-custom">
          <div className="max-w-3xl">
            <Badge className="bg-gold-500/20 text-gold-300 border-gold-500/30 mb-6">
              About Us
            </Badge>
            <h1 className="heading-xl text-white mb-6">
              Your Trusted Partner in Finding <span className="text-gold-400">Happiness</span>
            </h1>
            <p className="text-lg text-gray-300">
              For over 15 years, Marhaba Marriage Organization has been helping Pakistani and South Asian families find their perfect life partners through a blend of traditional values and modern technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-lg text-navy-800 mb-4">Our Mission</h2>
              <div className="w-16 h-1 bg-gold-500 rounded-full mb-6" />
              <p className="text-gray-600 mb-4 leading-relaxed">
                At Marhaba Marriage Organization, our mission is to provide a trusted, secure, and culturally sensitive platform for Pakistani and South Asian families to find compatible life partners for their loved ones.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                We believe that marriage is not just a union of two individuals but a coming together of two families. Our approach respects this sacred bond by ensuring thorough verification, maintaining privacy, and facilitating meaningful connections.
              </p>
              <p className="text-gray-600 leading-relaxed">
                With over 8,000 successful marriages and counting, we continue to be the trusted choice for families seeking matrimonial services.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our team"
                className="rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-gold-500/20 rounded-full" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-navy-100 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-navy-800 mb-4">Our Values</h2>
            <div className="gold-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-navy-600" />
                </div>
                <h3 className="font-display text-lg font-semibold text-navy-800 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-navy-800 mb-4">Our Journey</h2>
            <div className="gold-divider" />
          </div>

          <div className="max-w-3xl mx-auto">
            {timeline.map((item, idx) => (
              <div key={item.year} className="flex gap-8 mb-8 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold text-sm">
                    {item.year}
                  </div>
                  {idx < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-gold-200 mt-4" />
                  )}
                </div>
                <div className="pb-8">
                  <h3 className="font-display text-lg font-semibold text-navy-800">{item.title}</h3>
                  <p className="text-gray-600 mt-1">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-navy-700">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '25,000+', label: 'Active Profiles' },
              { value: '8,000+', label: 'Successful Marriages' },
              { value: '50+', label: 'Countries Served' },
              { value: '15+', label: 'Years of Experience' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-3xl md:text-4xl font-display font-bold text-white">{stat.value}</p>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
