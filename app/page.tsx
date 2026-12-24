import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PricingCalculator from '@/components/PricingCalculator';
import Services from '@/components/Services';
import WhyChooseUs from '@/components/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks';
import SpecialOffers from '@/components/SpecialOffers';
import WhatWeDo from '@/components/WhatWeDo';
import OurWork from '@/components/OurWork';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
// BookingForm removed - redirecting to book.bobhomecare.com instead
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const SITE = 'https://pricing.bobhomecare.com/';

type Props = { searchParams: Promise<{ lang?: string | string[] }> };

// The website opens this page as /?lang=ar or /?lang=en
const languageOf = async (searchParams: Props['searchParams']) => {
  const { lang } = await searchParams;
  return lang === 'ar' || lang === 'en' ? lang : undefined;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const ar = (await languageOf(searchParams)) === 'ar';
  const title = ar ? 'احسب سعر التنظيف | BOB Home Care' : 'Work out your cleaning price | BOB Home Care';
  const description = ar
    ? 'أسعار تنظيف الشقق الفندقية والتنظيف العميق والتنظيف قبل السكن وبعد التشطيب في القاهرة الجديدة والساحل الشمالي. اختر الخدمة والمساحة ويظهر لك السعر فوراً.'
    : 'Prices for service apartments, deep cleaning, and move-in and move-out cleaning in New Cairo and on the North Coast. Choose the service and the size to see the price.';
  const image = ar ? '/images/share-ar.jpg' : '/images/share-en.jpg';
  return {
    title,
    description,
    openGraph: { title, description, url: ar ? '/?lang=ar' : '/', siteName: 'BOB Home Care', images: [{ url: image, width: 1200, height: 630 }], locale: ar ? 'ar_EG' : 'en_US', type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function Home({ searchParams }: Props) {
  const asked = await languageOf(searchParams);

  return (
    <LanguageProvider asked={asked}>
      {/* Written here because Next.js drops ?lang=ar from an address at the root */}
      <link rel="canonical" href={asked === 'ar' ? `${SITE}?lang=ar` : SITE} />
      <link rel="alternate" hrefLang="ar" href={`${SITE}?lang=ar`} />
      <link rel="alternate" hrefLang="en" href={SITE} />
      {/* Same font files as site.css, asked for straight away */}
      <link rel="preload" as="font" type="font/woff2" crossOrigin="" href="https://fonts.gstatic.com/s/manrope/v23/xn7gYHE41ni1AdIRggexSvfedN4.woff2" />
      {asked === 'ar' && <link rel="preload" as="font" type="font/woff2" crossOrigin="" href="https://fonts.gstatic.com/s/alexandria/v6/UMBXrPdDqW66y0Y2usFeaijdA5E64BdCIg.woff2" />}
      {/* Sets the direction before anything is drawn, so Arabic never jumps */}
      {asked === 'ar' && <script dangerouslySetInnerHTML={{ __html: "document.documentElement.lang='ar';document.documentElement.dir='rtl'" }} />}
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <WhatWeDo />
        <Testimonials />
        <OurWork />
        <PricingCalculator />
        <Services />
        <SpecialOffers />
        <HowItWorks />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </LanguageProvider>
  );
}
