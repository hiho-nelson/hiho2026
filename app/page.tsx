"use client";

import HeroSection from '../components/HeroSection';

export default function Home() {
  return (
    <main>
      {/* Hero Section with Video Background */}
      <HeroSection />
      
      <div className='relative h-[500vh] bg-red-500 z-20'></div>

    </main>
  );
}
