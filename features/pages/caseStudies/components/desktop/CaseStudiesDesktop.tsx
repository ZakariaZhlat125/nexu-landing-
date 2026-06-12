'use client';

import { HeroSection } from '../HeroSection';
import { FeaturedCaseStudy } from '../FeaturedCaseStudy';
import { BentoGridDeployments } from '../BentoGridDeployments';
import { TerminalSection } from '../TerminalSection';

export function CaseStudiesDesktop() {
  return (
    <main className="pt-[120px] pb-[80px] px-[32px] max-w-screen-2xl mx-auto cyber-grid min-h-screen">
      <HeroSection />
      <FeaturedCaseStudy />
      <BentoGridDeployments />
      <TerminalSection />
    </main>
  );
}
