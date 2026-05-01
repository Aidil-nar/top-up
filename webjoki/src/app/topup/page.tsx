'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TopUpHero from '@/components/sections/TopUpHero';
import TopUpSection from '@/components/sections/TopUpSection';
import TopUpHowTo from '@/components/sections/TopUpHowTo';

export default function TopUpPage() {
  return (
    <>
      <Navbar />
      <main>
        <TopUpHero />
        <TopUpSection />
        <TopUpHowTo />
      </main>
      <Footer />
    </>
  );
}
