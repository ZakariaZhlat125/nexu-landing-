'use client';

export function OperativesGrid() {
  const operatives = [
    {
      id: 'PX-001-ALPHA',
      name: 'Vance Sterling',
      role: 'CHIEF ARCHITECT',
      description: 'Specializing in hyper-scale protocol orchestration and neural security layers.',
      status: 'ACTIVE',
      statusColor: 'primary',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXHxocYF9mSlW-mo8LWAeLSf0tA098eWhSHGA4fJ9XjdXAaJ9SqX-aX3QqDooYieU1T6SvXJU-uEoXozjvtxLZesHvwfilVn2yOgqxXTZHU3omjKKgv8jKbvWTynMe9DRfSy269YCl9HVf4Qq2L6oEuArCehTS3cTMT8SMbzwaOMiG_PlChAj_UQnFHw-Yt46-HeEn2RPV-6hhDd06blkDtAMfnp57HKJm-U60mfyJsq-3qoDrXPXN5Srim1ZJITG5FkC6HqpFXsLN',
      stats: [
        { label: 'UPTIME', value: '99.998%' },
        { label: 'LATENCY', value: '1.2ms' }
      ]
    },
    {
      id: 'PX-042-SIGMA',
      name: 'Elena V0',
      role: 'DATA COMMANDER',
      description: 'Leading the predictive analytics wing and multi-chain data synchronization protocols.',
      status: 'SYNCING',
      statusColor: 'secondary',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDv7JD7yYKmHS9RLzyqydLR4rpbMy7PoXqUVEbwvlrj3zZsNUqYqlSTl_gmPrCCfFe5SAkZNnI2m_Oxf6PAssEStM659-n9uPy-UKpAPT7SHrruejBezzro8-o6mFIVJ_JE0_XIZsu3F2LP4yodriHkeWK-BjK0ugK5-3LXrxuIhBeWU8qgiYbVFUBpB_z8nZvSdb5YYn7cjNm6NlNdr4jrszAFG5wFozhQkzRyskO_VHge2FY2sbCv3cTG5Rar0kpw1Hyn6H2V9R7',
      stats: [
        { label: 'THROUGHPUT', value: '4.2 PB/s' },
        { label: 'ENTROPY', value: 'MINIMAL' }
      ]
    },
    {
      id: 'PX-777-KINETIC',
      name: 'Kaelen Voss',
      role: 'NETWORK DEFENDER',
      description: 'Managing active threat mitigation and hardened infrastructure encryption cycles.',
      status: 'ACTIVE',
      statusColor: 'primary',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBRi_jixdiSPzPxiclgwhMtcWxyVGuMn_3UHrWufpRh-7bUByLJXCreWyIyRxQnPFsTLwe8hpkRx-Iq0TcPZm0p2_WmGlENQu72sAt3DQLxUeBl1awB_MWIE1lRJcbOMEi1oSDDqAWnqCYbHPm-LSMIE-xBBNyU2t-dIoiQe71BZA_yu1a6NouV-wGvTXTEcTsPvrnY_QQ54sYRhwN0vw0Im1zhzO2TvnzGFH4c8NUONQZsJcm1sDnPUJrwn_szAzDWum0DAu1S1Yaq',
      stats: [
        { label: 'THREATS', value: 'ZERO' },
        { label: 'ENCRYPTION', value: 'RSA-8192' }
      ]
    }
  ];

  const getStatusStyles = (color: string) => {
    if (color === 'secondary') {
      return {
        bg: 'rgba(236, 177, 255, 0.1)',
        border: 'rgba(236, 177, 255, 0.2)',
        dot: 'var(--secondary)',
        text: 'var(--secondary)',
        ring: 'rgba(236, 177, 255, 0.3)',
        imageBorder: 'var(--secondary)',
        imageShadow: '0 0 15px rgba(236, 177, 255, 0.3)',
      };
    }
    return {
      bg: 'rgba(0, 242, 255, 0.1)',
      border: 'rgba(0, 242, 255, 0.2)',
      dot: 'var(--primary-container)',
      text: 'var(--primary-container)',
      ring: 'rgba(0, 242, 255, 0.3)',
      imageBorder: 'var(--primary-container)',
      imageShadow: '0 0 15px rgba(0, 242, 255, 0.3)',
    };
  };

  return (
    <section data-section="cards" className="px-[32px] pb-[80px] max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[48px]">
        {operatives.map((operative) => {
          const styles = getStatusStyles(operative.statusColor);
          return (
            <div 
              key={operative.id} 
              className="operative-card glass-card p-[24px] relative overflow-hidden group"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                e.currentTarget.style.background = `radial-gradient(400px circle at ${x}px ${y}px, rgba(0, 242, 255, 0.05), transparent 40%)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(26, 28, 28, 0.6)';
              }}
            >
              <div className="flex justify-between items-start mb-[24px]">
                <div className="flex flex-col">
                  <span 
                    className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase mb-[4px]"
                    style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
                  >
                    OPERATIVE_ID
                  </span>
                  <span 
                    className="text-[13px] leading-[1.4]"
                    style={{ color: 'rgba(226, 226, 226, 0.6)', fontFamily: "'Space Mono', monospace" }}
                  >
                    #{operative.id}
                  </span>
                </div>
                <div 
                  className="flex items-center gap-[4px] px-[12px] py-[4px] border"
                  style={{ backgroundColor: styles.bg, borderColor: styles.border }}
                >
                  <div 
                    className="w-2 h-2 rounded-full status-pulse"
                    style={{ backgroundColor: styles.dot }}
                  />
                  <span 
                    className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                    style={{ color: styles.text, fontFamily: "'Space Mono', monospace" }}
                  >
                    {operative.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-center text-center py-[24px]">
                <div className="relative mb-[24px]">
                  <div 
                    className="portrait-ring absolute -inset-4 border-2 border-dashed rounded-full transition-all duration-600"
                    style={{ borderColor: styles.ring }}
                  />
                  <div 
                    className="w-32 h-32 rounded-full overflow-hidden border-2"
                    style={{ borderColor: styles.imageBorder, boxShadow: styles.imageShadow }}
                  >
                    <img
                      alt={operative.name}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      src={operative.image}
                    />
                  </div>
                </div>
                <h3 
                  className="text-[24px] leading-[1.3] font-semibold mb-[4px]"
                  style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {operative.name}
                </h3>
                <p 
                  className="text-[12px] leading-[1.0] tracking-widest font-medium uppercase mb-[24px]"
                  style={{ color: 'var(--secondary)', fontFamily: "'Space Mono', monospace" }}
                >
                  {operative.role}
                </p>
                <p 
                  className="text-[16px] leading-[1.5] px-[12px]"
                  style={{ color: 'var(--on-surface-variant)' }}
                >
                  {operative.description}
                </p>
              </div>
              <div className="mt-[24px] pt-[24px] border-t border-white/10 grid grid-cols-2 gap-[12px]">
                {operative.stats.map((stat, idx) => (
                  <div key={idx} className="bg-white/5 p-[12px]">
                    <span 
                      className="text-[10px] leading-[1.0] tracking-[0.1em] font-medium uppercase block"
                      style={{ color: 'rgba(226, 226, 226, 0.4)', fontFamily: "'Space Mono', monospace" }}
                    >
                      {stat.label}
                    </span>
                    <span 
                      className="text-[13px] leading-[1.4]"
                      style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
                    >
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
