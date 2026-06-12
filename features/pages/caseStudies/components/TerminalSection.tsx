'use client';

import { useState, useEffect } from 'react';

export function TerminalSection() {
  const [progress1, setProgress1] = useState(78);
  const [progress2, setProgress2] = useState(92);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress1(70 + Math.random() * 20);
      setProgress2(85 + Math.random() * 10);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      data-section="generic"
      className="mt-[80px] glass-panel rounded-xl overflow-hidden"
      onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.15)'}
      onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
    >
      <div 
        className="px-[24px] py-[8px] border-b border-white/10 flex justify-between items-center"
        style={{ backgroundColor: 'var(--surface-container-high)' }}
      >
        <div className="flex gap-[4px]">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
          <div className="w-3 h-3 rounded-full bg-green-500/50" />
        </div>
        <div 
          className="text-[13px] leading-[1.4]"
          style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
        >
          nexus_root@case_studies: ~
        </div>
        <div className="w-12" />
      </div>
      <div 
        className="p-[24px] md:p-[48px] text-[13px] leading-relaxed min-h-[300px]"
        style={{ 
          backgroundColor: 'rgba(0, 0, 0, 0.4)', 
          color: 'var(--primary-container)',
          fontFamily: "'Space Mono', monospace"
        }}
      >
        <p className="mb-[8px]">
          <span style={{ color: 'var(--secondary)' }}>$</span> initiating_global_audit --verbose
        </p>
        <p className="mb-[4px] opacity-60" style={{ color: 'var(--on-surface-variant)' }}>
          [LOG] Connection established: NODE_PARIS_01
        </p>
        <p className="mb-[4px] opacity-60" style={{ color: 'var(--on-surface-variant)' }}>
          [LOG] Connection established: NODE_NYC_04
        </p>
        <p className="mb-[4px] opacity-60" style={{ color: 'var(--on-surface-variant)' }}>
          [LOG] Connection established: NODE_SINGAPORE_09
        </p>
        <p className="mb-[8px]" style={{ color: 'var(--primary-container)' }}>
          [SUCCESS] Handshake complete. Fetching real-time efficiency metrics...
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px] py-[24px]">
          <div className="flex items-center gap-[24px]">
            <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden border border-white/10">
              <div 
                className="h-full transition-all duration-1000"
                style={{ 
                  width: `${progress1}%`,
                  backgroundColor: 'var(--primary-container)',
                  boxShadow: '0 0 10px rgba(0, 242, 255, 0.8)'
                }}
              />
            </div>
            <span className="min-w-[60px]">{progress1.toFixed(1)}%</span>
          </div>
          <div className="flex items-center gap-[24px]">
            <div className="w-full bg-white/5 h-4 rounded-full overflow-hidden border border-white/10">
              <div 
                className="h-full transition-all duration-1000"
                style={{ 
                  width: `${progress2}%`,
                  backgroundColor: 'var(--secondary)',
                  boxShadow: '0 0 10px rgba(236, 177, 255, 0.8)'
                }}
              />
            </div>
            <span className="min-w-[60px]">{progress2.toFixed(1)}%</span>
          </div>
        </div>
        <p className="mt-[24px] animate-pulse" style={{ color: 'var(--on-surface-variant)' }}>
          &gt; Monitoring grid integrity... cursor ready _
        </p>
      </div>
    </section>
  );
}
