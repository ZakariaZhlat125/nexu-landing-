'use client';

export function SecondaryFeatures() {
  const features = [
    {
      number: '01',
      title: 'Adaptive Latency',
      description: 'Our protocols automatically route data through the shortest geometric path in our fiber network.',
    },
    {
      number: '02',
      title: 'Neural Scaling',
      description: "Compute power fluctuates dynamically based on your model's inference demands in real-time.",
    },
    {
      number: '03',
      title: 'Binary Integrity',
      description: 'Every byte is validated against our blockchain-based ledger to prevent data poisoning.',
    },
  ];

  return (
    <section data-section="why-us" className="grid grid-cols-1 md:grid-cols-3 gap-[48px] border-t border-white/10 pt-[80px]">
      {features.map((feature) => (
        <div key={feature.number} className="flex flex-col gap-[8px]">
          <div 
            className="text-[13px] leading-[1.4] tracking-widest"
            style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
          >
            [ {feature.number} ]
          </div>
          <h4 
            className="text-[24px] leading-[1.3] font-semibold"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {feature.title}
          </h4>
          <p style={{ color: 'var(--on-surface-variant)' }}>
            {feature.description}
          </p>
        </div>
      ))}
    </section>
  );
}
