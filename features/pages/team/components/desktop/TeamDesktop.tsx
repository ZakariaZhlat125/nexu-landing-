'use client';

import { HeroSection } from '../HeroSection';
import { OperativesGrid } from '../OperativesGrid';
import { BentoStatsSection } from '../BentoStatsSection';
import { JoinGridCTA } from '../JoinGridCTA';

export function TeamDesktop() {
  return (
    <main className="pt-[80px] min-h-screen grid-bg">
      <HeroSection />
      <OperativesGrid />
      <BentoStatsSection />
      <JoinGridCTA />
    </main>
  );
}
