"use client";

import RotatingContentSection from "@/components/RotatingContentSection";
import HeroSection from "../components/HeroSection";

export default function Home() {
  return (
    <main>
      {/* Hero Section with Video Background */}
      <HeroSection />
      <RotatingContentSection />
      <div className="h-[250vh] relative bg-red-500" aria-hidden="true">
        Content Tow
      </div>
    </main>
  );
}
