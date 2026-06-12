'use client';

export function StatsBar() {
  const stats = [
    { label: 'LATENCY', value: '0.04ms', color: 'primary' },
    { label: 'UPTIME', value: '99.999%', color: 'secondary' },
    { label: 'NODES_ONLINE', value: '14,204', color: 'primary' },
    { label: 'SECURITY_LVL', value: 'OVERDRIVE', color: 'secondary' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-[24px] mt-[8px]">
      {stats.map((stat, idx) => (
        <div 
          key={idx}
          className="border-l-2 pl-[12px]"
          style={{ borderColor: stat.color === 'primary' ? 'var(--primary-container)' : 'var(--secondary)' }}
        >
          <span 
            className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase block"
            style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
          >
            {stat.label}
          </span>
          <span 
            className="text-[24px] leading-[1.1] tracking-[-0.02em] font-bold"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {stat.value}
          </span>
        </div>
      ))}
    </div>
  );
}
