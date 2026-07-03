import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/home/hero';
import { QuickSearch } from '@/components/home/quick-search';
import { FeaturedProfiles } from '@/components/home/featured-profiles';
import { HowItWorks } from '@/components/home/how-it-works';
import { SuccessStoriesPreview } from '@/components/home/success-stories-preview';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { Testimonials } from '@/components/home/testimonials';
import { Stats } from '@/components/home/stats';
import { CTA } from '@/components/home/cta';

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <QuickSearch />
      <FeaturedProfiles />
      <HowItWorks />
      <WhyChooseUs />
      <SuccessStoriesPreview />
      <Testimonials />
      <Stats />
      <CTA />
      <Footer />
    </main>
  );
}
