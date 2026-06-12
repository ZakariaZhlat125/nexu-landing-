'use client';

export function HeroSection() {
  return (
    <header data-section="hero" className="mb-[80px] text-center md:text-left">
      <div 
        className="inline-block px-[12px] py-[4px] border mb-[24px]"
        style={{ borderColor: 'rgba(0, 242, 255, 0.3)', backgroundColor: 'rgba(0, 242, 255, 0.1)' }}
      >
        <span 
          className="text-[12px] leading-[1.0] tracking-widest font-medium uppercase flex items-center gap-[8px]"
          style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
        >
          <span 
            className="w-2 h-2 animate-pulse"
            style={{ backgroundColor: 'var(--primary-container)' }}
          />
          NEON PROTOCOL ACTIVATED
        </span>
      </div>
      <h1 
        className="text-[48px] leading-[1.1] tracking-[-0.02em] font-bold mb-[24px] max-w-4xl uppercase"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Operational{' '}
        <span style={{ color: 'var(--primary-container)' }}>Declassified</span> Deployment
        Reports
      </h1>
      <p 
        className="text-[16px] leading-[1.5] max-w-2xl"
        style={{ color: 'var(--on-surface-variant)' }}
      >
        NexusSaaS architecture in the field. Real-time data integrity audits
        and efficiency benchmarks from the Neon Protocol grid.
      </p>
    </header>
  );
}
