'use client';

import { NODE_STATUSES } from '../../constants/home.constants';

export function GlobalNodesDesktop() {
  return (
    <section 
      data-section="features"
      className="w-full py-20 relative overflow-hidden"
      style={{ backgroundColor: 'rgba(12, 15, 15, 0.5)' }}
    >
      <div
        className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 10% 20%, #00dbe7 0%, transparent 40%)',
        }}
      />
      <div className="max-w-[1280px] mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative rounded-2xl overflow-hidden glass-panel border border-white/5 aspect-video pt-8">
          <div className="absolute inset-0 grayscale contrast-125 opacity-40 mix-blend-overlay">
            <img 
              className="w-full h-full object-cover"
              alt="A stylized digital map of a futuristic city with glowing neon blue traffic flows and purple data nodes highlighting server locations."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjYpj8OtwWuYCWQHtXnfRTDS7ZZbZfoAIfWiJoygsztBEzAOzxFCPILlMO6lcBs1L0m6J-QrEoUT0JTQG9qjo0pTvYzVHpYIr3-V8cHM2kLCwaRckGkgw1rH0fLX54U_2JmRASMUT_p81qYA_8PMljO2vDD6F1czvb1WilxjMuZfEAJWiaAz5dc48SGw2KwZ2BSNb92YEl2bskoaJxOV6OFPrZZ-x42n0tInmsICLnXLL17WpLfxMi4KlUYG7tHu2zZsYCSI2uuKZ_"
            />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div 
                className="absolute inset-0 animate-ping rounded-full opacity-20 size-12"
                style={{ backgroundColor: 'var(--primary-container)' }}
              />
              <div 
                className="size-6 rounded-full relative z-10"
                style={{ backgroundColor: 'var(--primary-container)', boxShadow: '0 0 15px rgba(0, 242, 255, 0.2)' }}
              />
            </div>
          </div>
          <div 
            className="absolute bottom-4 mx-2 glass-panel px-4 py-2 rounded-lg text-xs border border-white/10"
            style={{ fontFamily: "'Space Mono', monospace" }}
          >
            COORD: 37.7749° N, 122.4194° W
          </div>
        </div>

        <div className="space-y-6">
          <h2 
            className="text-[24px] leading-[1.3] font-semibold leading-tight"
            style={{ color: 'var(--on-surface)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Global Node Presence
          </h2>
          <p 
            className="text-[18px] leading-[1.6]"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            The Neon Protocol operates across 24 localized edge nodes, ensuring consistent performance for distributed neural networks regardless of geographic constraints.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {NODE_STATUSES.map((node) => (
              <div
                key={node.name}
                className="p-4 rounded-lg flex items-center gap-3 border"
                style={{ backgroundColor: 'var(--surface-container)', borderColor: 'var(--outline-variant)' }}
              >
                <div className="size-2 rounded-full bg-green-400" />
                <span className="text-sm font-medium">{node.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
