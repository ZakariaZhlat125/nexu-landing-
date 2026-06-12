'use client';

import { CodeOutlined, FileTextOutlined } from '@ant-design/icons';

export function FeaturedCaseStudy() {
  const stats = [
    { label: 'EFFICIENCY', value: '+42%', color: 'primary' },
    { label: 'LATENCY', value: '-180ms', color: 'primary' },
    { label: 'UPTIME', value: '99.999%', color: 'secondary' },
    { label: 'SECURITY', value: 'S-TIER', color: 'secondary' },
  ];

  const specs = [
    { label: 'Core Engine:', value: 'Neon-V8-Hydra' },
    { label: 'Protocol:', value: 'UDP/Quantum' },
    { label: 'Encryption:', value: 'Post-Quantum AES' },
    { label: 'Bandwidth:', value: '1.2 PB/s' },
  ];

  return (
    <section data-section="work" className="grid grid-cols-1 lg:grid-cols-12 gap-[24px] mb-[80px]">
      <div 
        className="lg:col-span-8 glass-panel rounded-xl p-0 flex flex-col relative scanner"
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.15)'}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
      >
        <img
          alt="Cybernetic Network Infrastructure"
          className="w-full h-[400px] object-cover opacity-60"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfQhUkWsWkUi8hCbmMojWJSiorWAyr5c2g1Z6OaYTApkqsy7rOCXfHTu_FrATsVS4CsQnQpEt76_Tb8fYgxXROj6XWnMeSfxRE_jMKZJ1sOoW78zgYvHulJs7t3sw6W3U9ZhbdNehpSzBOfIylCcqLiS3zu1MFMF2CXEwt6WxuAHef48HbhYoKT202Y-XGJq3crdGCTECRCwNOwQaEBQPQZ3vBtTxEgxPGjSCcwREA5Bli0MH-tt1qNOH6mnTC3kNJqtG1RaH_f3Fh"
        />
        <div className="p-[24px] md:p-[48px]">
          <div className="flex flex-wrap gap-[12px] mb-[24px]">
            <span 
              className="px-[12px] py-[4px] text-[13px] leading-[1.4] border"
              style={{ 
                backgroundColor: 'rgba(0, 242, 255, 0.15)', 
                color: 'var(--primary-container)',
                borderColor: 'rgba(0, 242, 255, 0.2)',
                fontFamily: "'Space Mono', monospace"
              }}
            >
              CASE_ID: AETHER_FLOW
            </span>
            <span 
              className="px-[12px] py-[4px] text-[13px] leading-[1.4] border"
              style={{ 
                backgroundColor: 'rgba(236, 177, 255, 0.15)', 
                color: 'var(--secondary)',
                borderColor: 'rgba(236, 177, 255, 0.2)',
                fontFamily: "'Space Mono', monospace"
              }}
            >
              STATUS: COMPLETED
            </span>
          </div>
          <h2 
            className="text-[48px] leading-[1.1] tracking-[-0.02em] font-bold mb-[24px]"
            style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Project: Aether Flow
          </h2>
          <p 
            className="text-[16px] leading-relaxed mb-[48px]"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            The deployment of Aether Flow involved re-engineering the latency
            pipelines for the world&apos;s largest synthetic intelligence exchange.
            By implementing the Neon Protocol&apos;s sub-atomic packet routing, we
            achieved near-zero transactional friction.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[24px]">
            {stats.map((stat) => (
              <div 
                key={stat.label}
                className="p-[8px] border-l-2"
                style={{ 
                  borderColor: stat.color === 'primary' ? 'var(--primary-container)' : 'var(--secondary)',
                  backgroundColor: 'var(--surface-container-low)'
                }}
              >
                <div 
                  className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase mb-[4px]"
                  style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
                >
                  {stat.label}
                </div>
                <div 
                  className="text-[24px] leading-[1.3] font-semibold"
                  style={{ 
                    color: stat.color === 'primary' ? 'var(--primary-container)' : 'var(--secondary)',
                    fontFamily: "'Space Grotesk', sans-serif"
                  }}
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="lg:col-span-4 flex flex-col gap-[24px]">
        <div 
          className="glass-panel rounded-xl p-[24px] flex-1"
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.15)'}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
        >
          <h3 
            className="text-[24px] leading-[1.3] font-semibold mb-[24px] flex items-center gap-[8px]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <CodeOutlined style={{ color: 'var(--primary-container)', fontSize: '20px' }} />
            Technical Specs
          </h3>
          <div 
            className="space-y-[24px] text-[13px] leading-[1.4]"
            style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
          >
            {specs.map((spec) => (
              <div key={spec.label} className="flex justify-between border-b border-white/5 pb-[4px]">
                <span>{spec.label}</span>
                <span style={{ color: 'var(--primary-container)' }}>{spec.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-[48px] hazard-stripe h-12 w-full flex items-center justify-center">
            <span 
              className="text-[12px] leading-[1.0] tracking-[0.1em] font-bold uppercase px-[8px]"
              style={{ 
                color: 'var(--primary-container)', 
                backgroundColor: 'var(--surface-dim)',
                fontFamily: "'Space Mono', monospace"
              }}
            >
              SYSTEM STABLE
            </span>
          </div>
        </div>
        <div 
          className="glass-panel rounded-xl p-[24px] flex flex-col justify-center items-center text-center gap-[24px] group"
          style={{ borderColor: 'rgba(0, 242, 255, 0.2)' }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.15)'}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
        >
          <div 
            className="w-16 h-16 rounded-full border flex items-center justify-center group-hover:bg-[rgba(0,242,255,0.2)] transition-all"
            style={{ borderColor: 'var(--primary-container)' }}
          >
            <FileTextOutlined style={{ color: 'var(--primary-container)', fontSize: '28px' }} />
          </div>
          <div>
            <h4 
              className="text-[24px] leading-[1.3] font-semibold"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Case PDF
            </h4>
            <p 
              className="text-[16px] leading-[1.5]"
              style={{ color: 'var(--on-surface-variant)' }}
            >
              Download full technical audit
            </p>
          </div>
          <button 
            className="w-full py-[8px] text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase border transition-all"
            style={{ 
              borderColor: 'var(--primary-container)', 
              color: 'var(--primary-container)',
              fontFamily: "'Space Mono', monospace"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--primary-container)';
              e.currentTarget.style.color = 'var(--on-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--primary-container)';
            }}
          >
            ACCESS DECLASSIFIED FILE
          </button>
        </div>
      </div>
    </section>
  );
}
