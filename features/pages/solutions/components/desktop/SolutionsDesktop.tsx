'use client';

import { HeroSection } from '../HeroSection';
import { BentoGridSolutions } from '../BentoGridSolutions';
import { DashboardSection } from '../DashboardSection';
import { CTASection } from '../CTASection';

export function SolutionsDesktop() {
  return (
    <main className="relative z-10 pt-[120px]">
      <HeroSection />
      <BentoGridSolutions />
      <DashboardSection />
      <CTASection />
    </main>
  );
}
