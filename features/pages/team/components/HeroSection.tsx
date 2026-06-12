'use client';

export function HeroSection() {
  return (
    <section data-section="hero" className="px-[32px] pt-[80px] pb-[48px] text-center relative overflow-hidden">
      <div className="max-w-3xl mx-auto">
        <span 
          className="text-[12px] leading-[1.0] tracking-[0.3em] font-medium uppercase mb-[8px] block"
          style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
        >
          Protocol Layer 01
        </span>
        <h1 
          className="text-[48px] md:text-[80px] font-bold leading-none mb-[24px] neon-glow"
          style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Meet The Grid
        </h1>
        <p 
          className="text-[16px] md:text-[18px] leading-[1.6] max-w-xl mx-auto"
          style={{ color: 'var(--on-surface-variant)' }}
        >
          The core neural network driving the future of decentralized SaaS. Architecting the next generation of protocol-led security and efficiency.
        </p>
      </div>
      <div className="h-[8px] w-full hazard-stripe mt-[48px] opacity-40" />
    </section>
  );
}
