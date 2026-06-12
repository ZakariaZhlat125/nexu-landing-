'use client';

export function CTASection() {
  return (
    <section data-section="cta" className="px-[32px] mb-[80px] max-w-5xl mx-auto">
      <div className="glass-panel p-[80px] rounded-2xl text-center relative overflow-hidden">
        <div 
          className="absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl"
          style={{ backgroundColor: 'rgba(0, 242, 255, 0.1)' }}
        ></div>
        <div 
          className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full blur-3xl"
          style={{ backgroundColor: 'rgba(236, 177, 255, 0.1)' }}
        ></div>
        <h2 
          className="text-[48px] leading-[1.1] font-bold tracking-[-0.02em] mb-[24px]"
          style={{ color: 'var(--on-surface)' }}
        >
          Ready to Upgrade?
        </h2>
        <p 
          className="text-[18px] leading-[1.6] mb-[48px] max-w-xl mx-auto"
          style={{ color: 'var(--on-surface-variant)' }}
        >
          Join the 500+ enterprises running their global infrastructure on the Neon Protocol. Scale instantly, secure completely.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-[24px]">
          <button 
            className="px-[80px] py-[24px] text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase rounded-sm hover:scale-105 transition-transform"
            style={{ backgroundColor: 'var(--primary-container)', color: 'var(--on-primary)' }}
          >
            Get Started
          </button>
          <button 
            className="px-[80px] py-[24px] text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase rounded-sm hover:bg-white/5 transition-all border"
            style={{ borderColor: 'var(--outline)', color: 'var(--on-surface)' }}
          >
            Talk to an Architect
          </button>
        </div>
      </div>
    </section>
  );
}
