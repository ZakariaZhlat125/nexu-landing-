'use client';

export function Footer() {
  return (
    <footer 
      className="w-full py-[80px] px-[32px] grid grid-cols-1 md:grid-cols-4 gap-[24px] border-t border-white/10"
      style={{ backgroundColor: 'var(--surface-container-lowest)' }}
    >
      <div className="md:col-span-1">
        <span 
          className="text-[24px] leading-[1.3] font-semibold mb-[24px] block"
          style={{ color: 'var(--secondary)' }}
        >
          NexusSaaS
        </span>
        <p 
          className="text-[16px] leading-[1.5]"
          style={{ color: 'var(--secondary-fixed-dim)' }}
        >
          Architecting the digital void with precision and power.
        </p>
      </div>
      <div>
        <h5 
          className="text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase mb-[24px]"
          style={{ color: 'var(--primary-bright)' }}
        >
          Solutions
        </h5>
        <ul className="space-y-[12px]">
          <li>
            <a 
              className="hover:translate-x-1 inline-block transform transition-colors"
              style={{ color: 'var(--on-surface-variant)' }}
              href="#"
            >
              Mesh Network
            </a>
          </li>
          <li>
            <a 
              className="hover:translate-x-1 inline-block transform transition-colors"
              style={{ color: 'var(--on-surface-variant)' }}
              href="#"
            >
              Quantum API
            </a>
          </li>
          <li>
            <a 
              className="hover:translate-x-1 inline-block transform transition-colors"
              style={{ color: 'var(--on-surface-variant)' }}
              href="#"
            >
              Edge Compute
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h5 
          className="text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase mb-[24px]"
          style={{ color: 'var(--primary-bright)' }}
        >
          NexusSaaS Protocol
        </h5>
        <ul className="space-y-[12px]">
          <li>
            <a 
              className="hover:translate-x-1 inline-block transform transition-colors"
              style={{ color: 'var(--on-surface-variant)' }}
              href="#"
            >
              Privacy
            </a>
          </li>
          <li>
            <a 
              className="hover:translate-x-1 inline-block transform transition-colors"
              style={{ color: 'var(--on-surface-variant)' }}
              href="#"
            >
              Terms
            </a>
          </li>
          <li>
            <a 
              className="hover:translate-x-1 inline-block transform transition-colors"
              style={{ color: 'var(--on-surface-variant)' }}
              href="#"
            >
              Security
            </a>
          </li>
          <li>
            <a 
              className="hover:translate-x-1 inline-block transform transition-colors"
              style={{ color: 'var(--on-surface-variant)' }}
              href="#"
            >
              Careers
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h5 
          className="text-[12px] leading-[1.0] font-medium tracking-[0.1em] uppercase mb-[24px]"
          style={{ color: 'var(--primary-bright)' }}
        >
          Newsletter
        </h5>
        <div className="relative">
          <input
            className="w-full bg-white/5 border-b-2 outline-none px-[12px] py-[4px] text-sm transition-all"
            style={{ 
              borderColor: 'var(--outline-variant)',
            }}
            placeholder="Enter terminal ID..."
            type="email"
          />
          <button 
            className="absolute right-0 bottom-1"
            style={{ color: 'var(--primary-container)' }}
          >
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
        <p 
          className="text-[10px] mt-[24px] uppercase tracking-tighter"
          style={{ color: 'var(--outline)' }}
        >
          © 2024 NexusSaaS Protocol. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
