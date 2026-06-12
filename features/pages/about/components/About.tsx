'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { HeroAboutDesktop } from './desktop/HeroAboutDesktop';
import { MissionPanelDesktop } from './desktop/MissionPanelDesktop';
import { VisionTimelineDesktop } from './desktop/VisionTimelineDesktop';
import { DynamicStatsDesktop } from './desktop/DynamicStatsDesktop';
import { HeroAboutMobile } from './mobile/HeroAboutMobile';

export function About() {
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (isDesktop) {
    return (
      <main className="pt-xl min-h-screen">
        <HeroAboutDesktop />
        <MissionPanelDesktop />
        <VisionTimelineDesktop />
        <DynamicStatsDesktop />
      </main>
    );
  }

  return (
    <main className="flex-1 p-gutter max-w-7xl mx-auto w-full pt-[80px]">
      <HeroAboutMobile />
    </main>
  );
}
