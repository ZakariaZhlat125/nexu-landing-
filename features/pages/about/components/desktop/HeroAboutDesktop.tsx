'use client';

export function HeroAboutDesktop() {
  return (
    <section data-section="hero" className="relative px-[32px] py-[80px] flex flex-col items-center justify-center text-center overflow-hidden">
      <div className="absolute -z-10 w-full h-full">
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[120px]"
          style={{ backgroundColor: 'rgba(0, 242, 255, 0.05)' }}
        />
      </div>
      <div className="mb-[8px] flex items-center gap-[4px]">
        <span 
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ backgroundColor: 'var(--primary-container)', boxShadow: '0 0 8px #00f2ff' }}
        />
        <span 
          className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase tracking-widest"
          style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
        >
          Protocol Active: 2024.09.12
        </span>
      </div>
      <h1 
        className="text-[48px] md:text-[80px] leading-tight mb-[24px] max-w-4xl mx-auto font-bold"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        We <span className="italic neon-glow" style={{ color: 'var(--primary-container)' }}>Code</span> the Future
      </h1>
      <p 
        className="text-[18px] leading-[1.6] max-w-2xl mx-auto mb-[48px]"
        style={{ color: 'var(--on-surface-variant)' }}
      >
        NexusSaaS is a decentralized engineering collective forging the next era of high-frequency digital infrastructure. We don't just build software; we architect the protocols of tomorrow.
      </p>
      <div className="flex gap-[24px]">
        <button 
          className="px-[48px] py-[24px] text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase transition-all"
          style={{ 
            backgroundColor: 'var(--primary-container)', 
            color: 'var(--on-primary-container)',
            fontFamily: "'Space Mono', monospace"
          }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.4)'}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
        >
          Download Manifesto
        </button>
        <button 
          className="px-[48px] py-[24px] border text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase transition-all"
          style={{ 
            borderColor: 'var(--primary-container)', 
            color: 'var(--primary-container)',
            fontFamily: "'Space Mono', monospace"
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 242, 255, 0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          View Github
        </button>
      </div>
    </section>
  );
}
