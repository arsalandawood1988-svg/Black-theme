import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, X, Crown, Star, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: 'PKR 0',
    period: 'Forever',
    description: 'Get started with basic features',
    features: [
      { text: 'Create profile', included: true },
      { text: 'Browse profiles', included: true },
      { text: 'Send 5 interests/month', included: true },
      { text: 'Basic search filters', included: true },
      { text: 'View contact details', included: false },
      { text: 'Priority listing', included: false },
      { text: 'Unlimited interests', included: false },
      { text: 'Profile highlighting', included: false },
    ],
    popular: false,
    cta: 'Get Started',
    variant: 'outline' as const,
  },
  {
    name: 'Premium',
    price: 'PKR 5,000',
    period: 'per month',
    description: 'Most popular for serious seekers',
    features: [
      { text: 'Create profile', included: true },
      { text: 'Browse profiles', included: true },
      { text: 'Send 20 interests/month', included: true },
      { text: 'Advanced search filters', included: true },
      { text: 'View contact details', included: true },
      { text: 'Priority listing', included: true },
      { text: 'Unlimited interests', included: false },
      { text: 'Profile highlighting', included: false },
    ],
    popular: true,
    cta: 'Choose Premium',
    variant: 'default' as const,
  },
  {
    name: 'VIP',
    price: 'PKR 15,000',
    period: 'per month',
    description: 'For maximum visibility and features',
    features: [
      { text: 'Create profile', included: true },
      { text: 'Browse profiles', included: true },
      { text: 'Unlimited interests', included: true },
      { text: 'All search filters', included: true },
      { text: 'View contact details', included: true },
      { text: 'Top priority listing', included: true },
      { text: 'Profile highlighting', included: true },
      { text: 'Personalized matchmaking', included: true },
    ],
    popular: false,
    cta: 'Go VIP',
    variant: 'outline' as const,
  },
];

const faqs = [
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes, you can cancel your subscription at any time. Your premium features will remain active until the end of your billing period.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit/debit cards, JazzCash, EasyPaisa, and bank transfers for your convenience.',
  },
  {
    question: 'Is my payment information secure?',
    answer: 'Absolutely. We use industry-standard encryption and never store your full payment details on our servers.',
  },
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer: 'Yes, you can change your plan at any time. When upgrading, you will be charged the prorated difference. When downgrading, the new rate applies at your next billing cycle.',
  },
];

export default function MembershipPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20 bg-gradient-to-br from-navy-600 via-navy-700 to-navy-800">
        <div className="absolute inset-0 bg-[url('/patterns/pattern.svg')] opacity-5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />

        <div className="relative container-custom text-center">
          <Badge className="bg-gold-500/20 text-gold-300 border-gold-500/30 mb-6">
            Membership Plans
          </Badge>
          <h1 className="heading-xl text-white mb-6">
            Choose Your Path to <span className="text-gradient">Happiness</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Upgrade to premium and unlock exclusive features to find your perfect match faster.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 -mt-10 relative z-10">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={`relative overflow-hidden ${
                  plan.popular ? 'border-2 border-gold-500 shadow-gold scale-105' : 'border border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gold-500 text-navy-900 gap-1">
                      <Star className="w-3 h-3 fill-navy-900" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                <CardHeader className="text-center pb-4 pt-8">
                  <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${
                    plan.popular ? 'bg-gold-100' : 'bg-navy-50'
                  }`}>
                    {plan.name === 'VIP' ? (
                      <Zap className={`w-8 h-8 ${plan.popular ? 'text-gold-600' : 'text-navy-600'}`} />
                    ) : (
                      <Crown className={`w-8 h-8 ${plan.popular ? 'text-gold-600' : 'text-navy-600'}`} />
                    )}
                  </div>
                  <CardTitle className="font-display text-2xl text-navy-800">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-display font-bold text-navy-800">{plan.price}</span>
                    <span className="text-gray-500 text-sm ml-1">/{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>

                <CardContent className="pb-8">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
                        )}
                        <span className={feature.included ? 'text-gray-700' : 'text-gray-400'}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.variant}
                    className={`w-full h-12 ${
                      plan.popular
                        ? 'bg-gold-500 hover:bg-gold-600 text-navy-900'
                        : plan.variant === 'outline'
                        ? 'border-navy-500 text-navy-600 hover:bg-navy-50'
                        : 'bg-navy-600 hover:bg-navy-700'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-navy-800 mb-4">Why Upgrade?</h2>
            <div className="gold-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Crown, title: 'Priority Visibility', description: 'Your profile appears at the top in search results' },
              { icon: Zap, title: 'More Interests', description: 'Send more interest requests to connect faster' },
              { icon: Star, title: 'View Contacts', description: 'Access contact details of premium members' },
              { icon: Check, title: 'Verified Badge', description: 'Get verified to build trust with potential matches' },
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="w-14 h-14 rounded-full bg-navy-50 flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-7 h-7 text-navy-600" />
                </div>
                <h3 className="font-semibold text-navy-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="heading-lg text-navy-800 mb-4">Frequently Asked Questions</h2>
            <div className="gold-divider" />
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <Card key={idx}>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-navy-800 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-navy-700">
        <div className="container-custom text-center">
          <h2 className="font-display text-2xl font-semibold text-white mb-4">
            Need Help Choosing the Right Plan?
          </h2>
          <p className="text-gray-300 mb-6">Our team is here to help you find the best option for your needs.</p>
          <Button className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold">
            Contact Support
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
