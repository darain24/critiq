import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Stats from '@/components/Stats';
import CodeSection from '@/components/CodeSection';
import DemoSection from '@/components/DemoSection';
import Providers from '@/components/Providers';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Features />
      <HowItWorks />
      <Stats />
      <CodeSection />
      <DemoSection />
      <Providers />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
