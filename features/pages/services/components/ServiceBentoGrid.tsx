'use client';

import { RobotOutlined, SafetyOutlined, WifiOutlined, CheckCircleOutlined, GlobalOutlined } from '@ant-design/icons';

export function ServiceBentoGrid() {
  const specs = [
    { label: 'PEAK THROUGHPUT', value: '1.2 PFLOPS / NODE' },
    { label: 'MEMORY FABRIC', value: 'HBM3e @ 4.8 TB/s' },
    { label: 'PRECISION', value: 'FP8 / FP16 Hybrid' },
  ];

  const securityFeatures = [
    'ZERO-TRUST ARCHITECTURE',
    'AES-GCM 256 BIT ENCRYPTION',
    'BIOMETRIC GATEWAYS',
  ];

  const regions = [
    { name: 'NORTH AMERICA', status: 'OPERATIONAL', color: 'primary' },
    { name: 'EUROPE-WEST', status: 'OPERATIONAL', color: 'primary' },
    { name: 'ASIA-PACIFIC', status: 'LOAD PEAK', color: 'secondary' },
    { name: 'AFRICA-CENTRAL', status: 'OPERATIONAL', color: 'primary' },
  ];

  return (
    <div data-section="features" className="grid grid-cols-1 md:grid-cols-12 gap-[24px] mb-[80px]">
      {/* Neural Compute */}
      <div 
        className="md:col-span-8 glass-card p-[48px] group transition-all duration-500"
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.3)'}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
      >
        <div className="flex flex-col md:flex-row gap-[48px] h-full">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-[12px] mb-[24px]">
                <div 
                  className="w-12 h-12 flex items-center justify-center border"
                  style={{ backgroundColor: 'rgba(0, 242, 255, 0.1)', borderColor: 'rgba(0, 242, 255, 0.3)' }}
                >
                  <RobotOutlined style={{ color: 'var(--primary-container)', fontSize: '32px' }} />
                </div>
                <h3 
                  className="text-[24px] leading-[1.3] font-semibold"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Neural Compute
                </h3>
              </div>
              <p 
                className="mb-[24px] leading-relaxed"
                style={{ color: 'var(--on-surface-variant)' }}
              >
                High-density GPU clusters optimized for transformer-based architectures and real-time inference. Scale your neural networks across our global mesh in seconds.
              </p>
              <div 
                className="space-y-[4px] text-[13px] leading-[1.4]"
                style={{ color: 'rgba(0, 242, 255, 0.8)', fontFamily: "'Space Mono', monospace" }}
              >
                {specs.map((spec, idx) => (
                  <div 
                    key={idx}
                    className={`flex justify-between py-[4px] ${idx < specs.length - 1 ? 'border-b border-white/5' : ''}`}
                  >
                    <span>{spec.label}</span>
                    <span style={{ color: 'var(--primary)' }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <button 
              className="mt-[48px] self-start border px-[24px] py-[8px] text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase transition-all"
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
              PROVISION NODE
            </button>
          </div>
          <div className="flex-1 min-h-[300px] relative overflow-hidden rounded-lg">
            <img 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
              alt="Neural Network"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDw46eiZxDZ3O9zOL0t5kP9AkpLhT6mLi5eq4XtaWanyCYR-l_LPq5hvg0p-86mt29K-k3uNtSxypexF5q3Z0_jwU3FUSPfntR3oO-YUHB3V_yJe8pPAq2BihKQ7jetrugN-uvKQ1GnU5i7h7wxCodCQ7mTfRpI_79SNBj-dF9QyJbGnx_5PzgupQVJHxnADvrhzhzG_yK1BITTv1z7x6UOxndukRs0q7GLop31-gMiPINs4hXvTxPmA_w1C9gFtwduc7qjrJSS7gNY"
            />
            <div 
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, var(--background), transparent, transparent)' }}
            />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="hazard-stripe h-4 w-full mb-2" />
              <span 
                className="text-[10px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                style={{ color: 'rgba(0, 242, 255, 0.6)', fontFamily: "'Space Mono', monospace" }}
              >
                SYSTEM STATUS: OPTIMAL
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Cyber Security */}
      <div 
        className="md:col-span-4 glass-card p-[24px] flex flex-col justify-between group transition-all"
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.3)'}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
      >
        <div>
          <div 
            className="w-10 h-10 flex items-center justify-center border mb-[24px]"
            style={{ backgroundColor: 'rgba(236, 177, 255, 0.1)', borderColor: 'rgba(236, 177, 255, 0.3)' }}
          >
            <SafetyOutlined style={{ color: 'var(--secondary)', fontSize: '24px' }} />
          </div>
          <h3 
            className="text-[24px] leading-[1.3] font-semibold mb-[12px]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Cyber Security
          </h3>
          <p 
            className="text-[16px] leading-[1.5] mb-[24px]"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Quantum-resistant encryption layers for decentralized data storage and inter-node communication protocols.
          </p>
          <ul className="space-y-[12px]">
            {securityFeatures.map((feature, idx) => (
              <li 
                key={idx}
                className="flex items-center gap-[4px] text-[13px] leading-[1.4]"
                style={{ color: 'var(--secondary)', fontFamily: "'Space Mono', monospace" }}
              >
                <CheckCircleOutlined style={{ fontSize: '16px' }} />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div 
          className="mt-[48px] relative h-32 rounded overflow-hidden"
          style={{ backgroundColor: 'var(--surface-container-low)' }}
        >
          <img 
            className="w-full h-full object-cover opacity-40 group-hover:opacity-80 transition-opacity" 
            alt="Security"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8BMtmEGTir1Y4pgNnyeq3CA3f13_vAeWJL70okdKEyCNq_U8e-YYtC2WFtAw6PkFAV5kL5NH6GelxXyAgT88IkGZmnpyXTzTymXAPiH_mQvotySPa-M8X57bQnKiQImRC_hsYDb6kru0BThBux1Q5Kwl3bX9OfkG832-Tjgm3wtGJH_BcHQkgRUvxng7rTH_xUJ5sRfIW7MTgq9RxHAXUjsXHA-V_9kulK-LV9jNA7CTuDFyHuXjOSuga9COvSo2CDmTsFnM9QrL_"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span 
              className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase px-[12px] py-[4px] border"
              style={{ 
                color: 'var(--secondary)', 
                backgroundColor: 'rgba(18, 20, 20, 0.8)',
                borderColor: 'rgba(236, 177, 255, 0.2)',
                fontFamily: "'Space Mono', monospace"
              }}
            >
              ENCRYPTING...
            </span>
          </div>
        </div>
      </div>

      {/* Edge Intelligence */}
      <div 
        className="md:col-span-4 glass-card p-[24px] flex flex-col justify-between group transition-all"
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.3)'}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
      >
        <div>
          <div 
            className="w-10 h-10 flex items-center justify-center border mb-[24px]"
            style={{ backgroundColor: 'rgba(0, 242, 255, 0.1)', borderColor: 'rgba(0, 242, 255, 0.3)' }}
          >
            <WifiOutlined style={{ color: 'var(--primary-container)', fontSize: '24px' }} />
          </div>
          <h3 
            className="text-[24px] leading-[1.3] font-semibold mb-[12px]"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Edge Intelligence
          </h3>
          <p 
            className="text-[16px] leading-[1.5] mb-[24px]"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Local processing at the source. Reduce latency and bandwidth costs by deploying smart protocols at the network edge.
          </p>
        </div>
        <div className="space-y-[24px]">
          <div 
            className="p-[12px] border-l-2"
            style={{ backgroundColor: 'var(--surface-container-high)', borderColor: 'var(--primary-container)' }}
          >
            <div className="flex justify-between items-center mb-[4px]">
              <span 
                className="text-[10px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
              >
                BANDWIDTH SAVING
              </span>
              <span 
                className="text-[13px] leading-[1.4]"
                style={{ color: 'var(--primary)', fontFamily: "'Space Mono', monospace" }}
              >
                88%
              </span>
            </div>
            <div className="w-full bg-white/5 h-1">
              <div 
                className="h-full"
                style={{ width: '88%', backgroundColor: 'var(--primary-container)' }}
              />
            </div>
          </div>
          <button 
            className="w-full py-[8px] border text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase transition-colors"
            style={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderColor: 'rgba(255, 255, 255, 0.1)',
              color: 'var(--on-surface)',
              fontFamily: "'Space Mono', monospace"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
          >
            VIEW PROTOCOLS
          </button>
        </div>
      </div>

      {/* Global Status Section */}
      <div 
        className="md:col-span-8 glass-card p-[48px] overflow-hidden relative"
        onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 20px rgba(0, 242, 255, 0.3)'}
        onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
      >
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-[24px] mb-[48px]">
            <div>
              <h3 
                className="text-[24px] leading-[1.3] font-semibold"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Global Grid Status
              </h3>
              <p 
                className="text-[13px] leading-[1.4]"
                style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
              >
                REAL-TIME TELEMETRY FEED v4.2.0
              </p>
            </div>
            <div className="flex gap-[24px]">
              <div className="text-right">
                <div 
                  className="text-[32px] leading-none font-bold"
                  style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  99.998%
                </div>
                <div 
                  className="text-[10px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                  style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
                >
                  AVERAGE UPTIME
                </div>
              </div>
              <div className="text-right">
                <div 
                  className="text-[32px] leading-none font-bold"
                  style={{ color: 'var(--secondary)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  12ms
                </div>
                <div 
                  className="text-[10px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                  style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
                >
                  PEAK LATENCY
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[24px]">
            {regions.map((region) => (
              <div 
                key={region.name}
                className="p-[12px] bg-white/5 border border-white/10"
              >
                <div 
                  className="text-[10px] leading-[1.0] tracking-[0.1em] font-medium uppercase mb-[4px]"
                  style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
                >
                  {region.name}
                </div>
                <div className="flex items-center gap-[4px]">
                  <span 
                    className={`w-2 h-2 rounded-full ${region.color === 'secondary' ? 'animate-pulse' : ''}`}
                    style={{ 
                      backgroundColor: region.color === 'primary' ? 'var(--primary-container)' : 'var(--secondary)',
                      boxShadow: region.color === 'primary' ? '0 0 5px #00f2ff' : '0 0 5px #ecb1ff'
                    }}
                  />
                  <span 
                    className="text-[13px] leading-[1.4]"
                    style={{ 
                      color: region.color === 'primary' ? 'var(--primary)' : 'var(--secondary)',
                      fontFamily: "'Space Mono', monospace"
                    }}
                  >
                    {region.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          {/* Chart Visualization */}
          <div 
            className="mt-[48px] h-32 w-full border flex items-end gap-1 p-2"
            style={{ backgroundColor: 'rgba(12, 15, 15, 0.5)', borderColor: 'rgba(255, 255, 255, 0.05)' }}
          >
            {[40, 45, 35, 60, 80, 50, 42, 30].map((height, idx) => (
              <div 
                key={idx}
                className="flex-1 animate-pulse border-t"
                style={{ 
                  height: `${height}%`,
                  backgroundColor: idx === 4 ? 'rgba(236, 177, 255, 0.2)' : 'rgba(0, 242, 255, 0.2)',
                  borderColor: idx === 4 ? 'rgba(236, 177, 255, 0.5)' : 'rgba(0, 242, 255, 0.5)',
                  animationDelay: `${idx * 0.1}s`
                }}
              />
            ))}
          </div>
        </div>
        {/* Background visual */}
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none translate-x-1/4 translate-y-1/4">
          <GlobalOutlined style={{ fontSize: '240px' }} />
        </div>
      </div>
    </div>
  );
}
