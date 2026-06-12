'use client';

import {
  DeploymentUnitOutlined,
  DashboardOutlined,
  SafetyOutlined,
  ApiOutlined,
} from '@ant-design/icons';

export function BentoGridSolutions() {
  return (
    <section data-section="grid" className="px-[32px] mb-[80px] max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-[24px] h-auto md:h-[600px]">
        {/* Global Mesh Network Card */}
        <div className="md:col-span-2 md:row-span-2 glass-panel p-[48px] flex flex-col justify-between card-glow transition-all">
          <div>
            <div 
              className="w-12 h-12 flex items-center justify-center rounded-sm mb-[24px] border"
              style={{ backgroundColor: 'rgba(0, 242, 255, 0.2)', borderColor: 'rgba(0, 242, 255, 0.4)' }}
            >
              <DeploymentUnitOutlined 
                style={{ color: 'var(--primary-container)', fontSize: '24px' }}
              />
            </div>
            <h3 
              className="text-[24px] leading-[1.3] font-semibold mb-[24px]"
              style={{ color: 'var(--primary)' }}
            >
              Global Mesh Network
            </h3>
            <p 
              className="text-[16px] leading-[1.5]"
              style={{ color: 'var(--on-surface-variant)' }}
            >
              A decentralized routing architecture that bypasses traditional backbone congestion. Our protocol utilizes quantum-safe tunneling to ensure 99.999% uptime across 142 edge nodes globally.
            </p>
          </div>
          <div className="mt-[48px]">
            <div className="flex justify-between text-[10px] font-medium tracking-[0.1em] uppercase mb-[4px]">
              <span style={{ color: 'var(--outline)' }}>Latency (Global Avg)</span>
              <span style={{ color: 'var(--primary-container)' }}>0.04ms</span>
            </div>
            <div 
              className="h-1 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--surface-container-highest)' }}
            >
              <div 
                className="h-full w-[92%] animate-pulse-cyan"
                style={{ backgroundColor: 'var(--primary-container)' }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quantum Analytics */}
        <div className="md:col-span-2 glass-panel p-[48px] flex items-center gap-[24px] card-glow transition-all">
          <div className="flex-1">
            <h3 
              className="text-[24px] leading-[1.3] font-semibold mb-[12px]"
              style={{ color: 'var(--primary)' }}
            >
              Quantum Analytics
            </h3>
            <p 
              className="text-[16px] leading-[1.5] text-sm"
              style={{ color: 'var(--on-surface-variant)' }}
            >
              Real-time predictive modeling with sub-millisecond data ingestion.
            </p>
          </div>
          <div 
            className="w-24 h-24 border rounded-full flex items-center justify-center relative"
            style={{ borderColor: 'var(--outline-variant)' }}
          >
            <DashboardOutlined 
              className="text-4xl animate-spin"
              style={{ color: 'var(--secondary)', animationDuration: '8s', fontSize: '36px' }}
            />
            <div 
              className="absolute inset-0 border-2 rounded-full animate-ping"
              style={{ borderColor: 'rgba(0, 242, 255, 0.2)', animationDuration: '4s' }}
            ></div>
          </div>
        </div>

        {/* Security Matrix */}
        <div className="glass-panel p-[24px] card-glow transition-all">
          <SafetyOutlined 
            className="mb-[12px] block"
            style={{ color: 'var(--primary-container)', fontSize: '24px' }}
          />
          <h4 
            className="text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase mb-[4px]"
            style={{ color: 'var(--primary)' }}
          >
            Security Matrix
          </h4>
          <p 
            className="text-xs"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Self-healing zero trust layers.
          </p>
        </div>

        {/* API Integration */}
        <div className="glass-panel p-[24px] card-glow transition-all">
          <ApiOutlined 
            className="mb-[12px] block"
            style={{ color: 'var(--primary-container)', fontSize: '24px' }}
          />
          <h4 
            className="text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase mb-[4px]"
            style={{ color: 'var(--primary)' }}
          >
            API Forge
          </h4>
          <p 
            className="text-xs"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Automated SDK generation for any stack.
          </p>
        </div>
      </div>
    </section>
  );
}
