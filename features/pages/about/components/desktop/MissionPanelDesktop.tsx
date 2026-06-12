'use client';

import { SafetyOutlined } from '@ant-design/icons';
import { MISSION_STATUSES } from '../../constants/about.constants';

export function MissionPanelDesktop() {
  return (
    <section data-section="features" className="px-[32px] py-[48px] grid grid-cols-1 lg:grid-cols-12 gap-[24px] max-w-screen-2xl mx-auto">
      <div className="lg:col-span-4 space-y-[24px]">
        <div className="glass-panel p-[24px] rounded-xl">
          <h3 
            className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase mb-[24px]"
            style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
          >
            MISSION_STATUS
          </h3>
          <div className="space-y-[8px]">
            {MISSION_STATUSES.map((status) => (
              <div key={status.label}>
                <div className="flex justify-between items-center">
                  <span 
                    className="text-[13px] leading-[1.4] opacity-60"
                    style={{ fontFamily: "'Space Mono', monospace" }}
                  >
                    {status.label}
                  </span>
                  <span 
                    className="text-[13px] leading-[1.4]"
                    style={{ 
                      fontFamily: "'Space Mono', monospace",
                      color: status.status === 'active' ? 'var(--primary-container)' : 'var(--secondary)'
                    }}
                  >
                    {status.value}
                  </span>
                </div>
                <div 
                  className="w-full h-1 rounded-full overflow-hidden mt-1"
                  style={{ backgroundColor: 'var(--surface-variant)' }}
                >
                  <div
                    className="h-full"
                    style={{ 
                      width: status.value,
                      backgroundColor: status.status === 'active' ? 'var(--primary-container)' : 'var(--secondary)',
                      boxShadow: status.status === 'active' ? '0 0 8px #00f2ff' : '0 0 8px #d05bff'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-[48px] pt-[8px] border-t border-white/5">
            <div className="flex gap-[12px] items-center">
              <SafetyOutlined style={{ color: 'var(--primary-container)', fontSize: '20px' }} />
              <p 
                className="text-[16px] leading-[1.5]"
                style={{ color: 'var(--on-surface-variant)' }}
              >
                Zero-knowledge proof architecture implemented across all tiers.
              </p>
            </div>
          </div>
        </div>
        <div 
          className="glass-panel p-[24px] rounded-xl hazard-stripe"
          style={{ borderColor: 'rgba(0, 242, 255, 0.2)' }}
        >
          <h3 
            className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase mb-[4px]"
            style={{ color: 'var(--on-surface)', fontFamily: "'Space Mono', monospace" }}
          >
            URGENT_UPDATE
          </h3>
          <p 
            className="text-[13px] leading-[1.4]"
            style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
          >
            Expansion of the Nexus Grid to include Layer 3 synthetic assets is now 72% complete. Anticipate full synchronization by Q4.
          </p>
        </div>
      </div>

      <div className="lg:col-span-8 h-[500px] rounded-xl overflow-hidden glass-panel relative">
        <img 
          className="w-full h-full object-cover opacity-80 mix-blend-screen"
          alt="A sprawling futuristic laboratory filled with holographic data displays and semi-transparent server racks glowing in electric cyan and neon purple."
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU9kXV2fMYUNpaN-ORz1v3wb6AzRy9oqfFu8j9kqcwY8uLxeniG_QLvIZnbsSVhXCh_7wxcexRyeIxA1kMGUtpWu49w90AeqOauetRjdGzfTmzQJw1Z_piA4RFFExW-pES7FCkgNBXCFiC8t9YgTqpQVmFtvTrya2_cFlm_UhaEQCroqTutEF6KCYsXzLBc_o5B1g-JAThq-V8s5lwvHKz4RTs8cAq0TjbTA1WaDioJdrxrH0hWjlU7mSiVx-j21m6KfPc3ZApFGlg"
        />
        <div 
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, var(--background), transparent, transparent)' }}
        />
        <div className="absolute bottom-[24px] left-[24px]">
          <div 
            className="backdrop-blur-md p-[24px] border border-white/10 inline-block"
            style={{ backgroundColor: 'rgba(12, 15, 15, 0.8)' }}
          >
            <h4 
              className="text-[24px] leading-[1.3] font-semibold mb-[4px]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Nexus Forge 01
            </h4>
            <p 
              className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
              style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
            >
              Primary R&D Facility // Location: [REDACTED]
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
