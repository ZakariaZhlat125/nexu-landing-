'use client';

import { DYNAMIC_STATS } from '../../constants/about.constants';

export function DynamicStatsDesktop() {
  return (
    <section 
      data-section="stats"
      className="px-[32px] py-[80px] relative overflow-hidden"
      style={{ backgroundColor: 'rgba(12, 15, 15, 0.5)' }}
    >
      <div 
        className="absolute top-0 left-0 w-full h-[1px]"
        style={{ background: 'linear-gradient(to right, transparent, rgba(0, 242, 255, 0.3), transparent)' }}
      />
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-[80px]">
        {DYNAMIC_STATS.map((stat) => (
          <div key={stat.id} className="text-center">
            <div 
              className="text-[48px] leading-[1.1] tracking-[-0.02em] font-bold mb-[4px]"
              style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              {stat.value}{stat.suffix}
            </div>
            <div 
              className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase opacity-60"
              style={{ fontFamily: "'Space Mono', monospace" }}
            >
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
