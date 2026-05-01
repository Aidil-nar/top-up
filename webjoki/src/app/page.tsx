'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TopUpHero from '@/components/sections/TopUpHero';
import TopUpSection from '@/components/sections/TopUpSection';
import TopUpHowTo from '@/components/sections/TopUpHowTo';
import PaymentSection from '@/components/sections/PaymentSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FaqSection from '@/components/sections/FaqSection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <TopUpHero />
        <TopUpSection />
        <TopUpHowTo />
        <PaymentSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
