'use client';

export function HeroSection() {
  return (
    <section data-section="hero" className="px-[32px] mb-[80px] max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-[24px] items-center">
        <div className="md:col-span-6">
          <span 
            className="text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase mb-[24px] block"
            style={{ color: 'var(--primary-container)' }}
          >
            Protocol Alpha-7
          </span>
          <h1 
            className="text-[48px] leading-[1.1] font-bold tracking-[-0.02em] mb-[24px]"
            style={{ color: 'var(--on-surface)' }}
          >
            Neon Protocol <br />
            <span className="neon-glow" style={{ color: 'var(--primary-container)' }}>Solutions</span>
          </h1>
          <p 
            className="text-[18px] leading-[1.6] max-w-lg"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            The next generation of infrastructure logic. Decouple your operational overhead with the NexusSaaS Neon Protocol, architected for zero-latency execution.
          </p>
          <div className="mt-[48px] flex gap-[24px]">
            <button 
              className="px-[48px] py-[24px] text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase rounded-sm hover:shadow-[0_0_25px_rgba(0,242,255,0.5)] transition-all"
              style={{ backgroundColor: 'var(--primary-container)', color: 'var(--on-primary)' }}
            >
              Initialize Deployment
            </button>
            <button 
              className="px-[48px] py-[24px] text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase rounded-sm hover:bg-primary-container/10 transition-all border"
              style={{ borderColor: 'var(--primary-container)', color: 'var(--primary-container)' }}
            >
              View Whitepaper
            </button>
          </div>
        </div>
        <div className="md:col-span-6 relative">
          <div className="glass-panel p-2rounded-md overflow-hidden group">
            <img 
              alt="Global Mesh Network Visualization"
              className="w-full  h-[400px] object-cover rounded-md opacity-80 group-hover:opacity-100 transition-opacity duration-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuEkwJwd5B1CjJF_lPtnTXOoIR8dIVuPX7wGtqiXm7_FzsUFeHXOjHtvFtCWUT5L5qK8GOIoNmajWYepZxBSoYYKTErXoBjWACyKU8uZnWa5jCSksE60_o2GYxJBLSfkPAH89y5K013pSJGfwhR9GtyS8eTbZ4iE36yreWkJEdLfhYBQvPs-drf0T0lPbcCE8LPoT3KY1tnhw50TuLTAcwCUhFvRKJVzoHklV6RAFAJxMI1HTRdOyt4j6GFi_5-kFq5G-kcBLK9BR2"
            />
            <div 
              className="absolute inset-0 bg-gradient-to-t to-transparent opacity-40"
              style={{ background: 'linear-gradient(to top, var(--surface), transparent)' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}
