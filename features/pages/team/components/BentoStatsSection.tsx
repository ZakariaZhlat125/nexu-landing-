'use client';

import { CloudSyncOutlined, SafetyOutlined } from '@ant-design/icons';

export function BentoStatsSection() {
  return (
    <section data-section="stats" className="px-[32px] pb-[80px] max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-[24px] h-auto md:h-[400px]">
        <div className="md:col-span-2 glass-card p-[48px] flex flex-col justify-center">
          <CloudSyncOutlined 
            style={{ color: 'var(--primary-container)', fontSize: '48px', marginBottom: '8px' }} 
          />
          <h2 
            className="text-[24px] leading-[1.3] font-semibold mb-[12px]"
            style={{ color: 'var(--primary)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            The Network Core
          </h2>
          <p 
            className="text-[16px] leading-[1.5]"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Our team operates across 12 distributed nodes globally, maintaining a constant presence in the digital void to ensure your SaaS protocol never sleeps.
          </p>
        </div>
        <div 
          className="md:col-span-1 glass-card p-[48px] border-l-4 flex flex-col justify-end"
          style={{ borderLeftColor: 'var(--primary-container)' }}
        >
          <span 
            className="text-[64px] font-bold leading-none neon-glow"
            style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            24/7
          </span>
          <span 
            className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase mt-[8px]"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            PROTOCOL MONITORING
          </span>
        </div>
        <div 
          className="md:col-span-1 glass-card p-[48px] flex flex-col justify-end overflow-hidden relative"
          style={{ backgroundColor: 'rgba(0, 242, 255, 0.05)' }}
        >
          <div className="absolute top-0 right-0 p-[8px] opacity-10">
            <SafetyOutlined style={{ fontSize: '120px' }} />
          </div>
          <span 
            className="text-[64px] font-bold leading-none neon-glow"
            style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            0
          </span>
          <span 
            className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase mt-[8px]"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            BREACH INCIDENTS
          </span>
        </div>
      </div>
    </section>
  );
}
