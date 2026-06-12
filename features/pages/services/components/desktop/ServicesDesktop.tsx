'use client';

import { HeroSection } from '../HeroSection';
import { ServiceBentoGrid } from '../ServiceBentoGrid';
import { SecondaryFeatures } from '../SecondaryFeatures';

export function ServicesDesktop() {
  return (
    <main className="pt-[128px] pb-[80px] px-[32px] max-w-screen-2xl mx-auto grid-pattern min-h-screen">
      <HeroSection />
      <ServiceBentoGrid />
      <SecondaryFeatures />
    </main>
  );
}
