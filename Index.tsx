import { useLenis } from '@/hooks/useLenis';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Ticker } from '@/components/Ticker';
import { About } from '@/components/About';
import { MenuSection } from '@/components/MenuSection';
import { Featured } from '@/components/Featured';
import { Stats } from '@/components/Stats';
import { Gallery } from '@/components/Gallery';
import { Testimonials } from '@/components/Testimonials';
import { FindUs } from '@/components/FindUs';
import { Footer } from '@/components/Footer';

const Index = () => {
  useLenis();

  return (
    <>
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <MenuSection />
      <Featured />
      <Stats />
      <Gallery />
      <Testimonials />
      <FindUs />
      <Footer />
    </>
  );
};

export default Index;
