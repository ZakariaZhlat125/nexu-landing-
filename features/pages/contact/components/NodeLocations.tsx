'use client';

import { EnvironmentOutlined, CloudServerOutlined } from '@ant-design/icons';

export function NodeLocations() {
  const locations = [
    { name: 'NEO_TOKYO_HUB', coords: '35.6762° N, 139.6503° E', icon: 'location' },
    { name: 'BERLIN_QUANTUM_CELL', coords: '52.5200° N, 13.4050° E', icon: 'server' },
  ];

  return (
    <div className="glass-panel p-[24px] flex flex-col gap-[24px]">
      <h4 
        className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase border-b border-white/10 pb-[4px]"
        style={{ color: 'var(--primary)', fontFamily: "'Space Mono', monospace" }}
      >
        PHYSICAL_NODES_LOCATION
      </h4>
      <div className="space-y-[24px]">
        {locations.map((location, idx) => (
          <div 
            key={idx} 
            className="flex items-center gap-[24px] p-[12px] border border-white/5 transition-all cursor-crosshair group"
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(0, 242, 255, 0.4)';
              e.currentTarget.style.boxShadow = 'inset 0 0 10px rgba(0, 242, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div 
              className="w-12 h-12 flex items-center justify-center rounded transition-all"
              style={{ backgroundColor: 'rgba(0, 242, 255, 0.1)' }}
            >
              {location.icon === 'location' ? (
                <EnvironmentOutlined style={{ color: 'var(--primary-container)', fontSize: '20px' }} />
              ) : (
                <CloudServerOutlined style={{ color: 'var(--primary-container)', fontSize: '20px' }} />
              )}
            </div>
            <div>
              <p 
                className="text-[18px] font-semibold"
                style={{ color: 'var(--on-surface)', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {location.name}
              </p>
              <p 
                className="text-[13px] leading-[1.4]"
                style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
              >
                {location.coords}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
