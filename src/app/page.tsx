import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import Rooms from '@/components/Rooms/Rooms';
import Testimonials from '@/components/Testimonials/Testimonials';
import CTABanner from '@/components/CTABanner/CTABanner';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <Rooms />
        <Testimonials />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
