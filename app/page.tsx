import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Stats } from '@/components/Stats';
import { About } from '@/components/About';
import { Features } from '@/components/Features';
import { HowItWorks } from '@/components/HowItWorks';
import { Properties } from '@/components/Properties';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Stats />
      <About />
      <Features />
      <HowItWorks />
      <Properties />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}
