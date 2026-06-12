'use client';

export function JoinGridCTA() {
  return (
    <section data-section="cta" className="px-[32px] pb-[80px]">
      <div className="max-w-4xl mx-auto glass-card p-[80px] text-center relative overflow-hidden">
        <div 
          className="absolute -top-12 -left-12 w-32 h-32 blur-[60px] rounded-full"
          style={{ backgroundColor: 'rgba(0, 242, 255, 0.1)' }}
        />
        <div 
          className="absolute -bottom-12 -right-12 w-32 h-32 blur-[60px] rounded-full"
          style={{ backgroundColor: 'rgba(236, 177, 255, 0.1)' }}
        />
        <h2 
          className="text-[48px] leading-[1.1] tracking-[-0.02em] font-bold mb-[24px]"
          style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Ready to Interface?
        </h2>
        <p 
          className="text-[18px] leading-[1.6] mb-[48px] max-w-2xl mx-auto"
          style={{ color: 'var(--on-surface-variant)' }}
        >
          We are always looking for high-capacity operatives to join the Nexus Protocol. If you possess elite-tier logic, architecturally sound code, and a drive for the futuristic, we want you.
        </p>
        <div className="flex flex-col md:flex-row gap-[24px] justify-center">
          <button 
            className="px-[80px] py-[8px] text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase rounded-[4px] transition-all"
            style={{ 
              backgroundColor: 'var(--primary-container)', 
              color: 'var(--on-primary)',
              fontFamily: "'Space Mono', monospace"
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.8)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            View Open Terminals
          </button>
          <button 
            className="px-[80px] py-[8px] border text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase rounded-[4px] transition-all"
            style={{ 
              borderColor: 'var(--primary-container)', 
              color: 'var(--primary-container)',
              fontFamily: "'Space Mono', monospace"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(0, 242, 255, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            Request Credentials
          </button>
        </div>
      </div>
    </section>
  );
}
