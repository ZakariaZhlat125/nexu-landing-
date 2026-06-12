'use client';

export function HeroSection() {
  return (
    <header data-section="hero" className="mb-[80px] max-w-4xl">
      <div className="flex items-center gap-[4px] mb-[8px]">
        <span 
          className="w-2 h-2 animate-pulse"
          style={{ backgroundColor: 'var(--primary-container)', boxShadow: '0 0 8px #00f2ff' }}
        />
        <span 
          className="text-[12px] leading-[1.0] tracking-widest font-medium uppercase"
          style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
        >
          NEON PROTOCOL ACTIVATED
        </span>
      </div>
      <h1 
        className="text-[48px] md:text-[64px] leading-none mb-[24px] font-bold tracking-[-0.02em]"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Next-Gen <span style={{ color: 'var(--primary-container)' }}>Quantum Services</span> for the Neural Era
      </h1>
      <p 
        className="text-[18px] leading-[1.6] max-w-2xl"
        style={{ color: 'var(--on-surface-variant)' }}
      >
        NexusSaaS provides the foundational infrastructure for decentralized intelligence. Deploy edge computing nodes, secure your neural assets, and orchestrate global operations with sub-millisecond latency.
      </p>
    </header>
  );
}
