'use client';

import { ThunderboltOutlined, SettingOutlined } from '@ant-design/icons';
import { HERO_STATS, TERMINAL_LINES } from '../../constants/home.constants';

export function HeroDesktop() {
  return (
    <section data-section="hero" className="max-w-[1280px] w-full px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div 
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border w-fit"
            style={{ borderColor: 'rgba(0, 242, 255, 0.3)', backgroundColor: 'rgba(0, 242, 255, 0.1)', color: 'var(--primary-container)' }}
          >
            <ThunderboltOutlined style={{ fontSize: '14px' }} />
            <span className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase">Protocol v4.0 Active</span>
          </div>
          <h1 
            className="text-[48px] leading-[1.1] tracking-[-0.02em] font-bold neon-glow"
            style={{ color: 'var(--on-surface)' }}
          >
            Architecting the <br />
            <span style={{ color: 'var(--primary-container)' }}>Neural Future</span>
          </h1>
          <p 
            className="text-[18px] leading-[1.6] max-w-xl"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Experience the Neon Protocol. Deploy glassmorphic terminal interfaces with real-time telemetry and 3D network clusters for hyper-scale operations.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button 
            className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 text-base font-bold transition-all hover:scale-105"
            style={{ backgroundColor: 'var(--primary-container)', color: 'var(--on-primary-container)', boxShadow: '0 0 15px rgba(0, 242, 255, 0.2)' }}
          >
            Initialize Protocol
          </button>
          <button 
            className="flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 border text-base font-bold hover:brightness-110 transition-all"
            style={{ borderColor: 'var(--outline-variant)', backgroundColor: 'var(--surface-container-low)', color: 'var(--on-surface)' }}
          >
            View Documentation
          </button>
        </div>
        <div className="flex gap-8 border-t pt-8" style={{ borderColor: 'var(--outline-variant)' }}>
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span 
                className="text-[13px] leading-[1.4] uppercase tracking-widest"
                style={{ 
                  color: stat.color === 'primary' ? 'var(--primary-container)' : 
                         stat.color === 'secondary' ? 'var(--secondary)' : 'var(--primary-fixed-dim)',
                  fontFamily: "'Space Mono', monospace"
                }}
              >
                {stat.label}
              </span>
              <span className="text-2xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Glass Terminal Interface */}
      <div className="relative group">
        <div 
          className="absolute -inset-1 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"
          style={{ background: 'linear-gradient(to right, var(--primary-container), var(--secondary))' }}
        />
        <div className="relative glass-panel rounded-xl overflow-hidden border border-white/10 flex flex-col aspect-video lg:aspect-square">
          <div 
            className="px-4 py-2 border-b border-white/5 flex items-center justify-between"
            style={{ backgroundColor: 'rgba(51, 53, 53, 0.5)' }}
          >
            <div className="flex gap-1.5">
              <div className="size-2.5 rounded-full bg-red-500/50" />
              <div className="size-2.5 rounded-full bg-yellow-500/50" />
              <div className="size-2.5 rounded-full bg-green-500/50" />
            </div>
            <span 
              className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
              style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
            >
              nexus_terminal_v4.exe
            </span>
            <SettingOutlined style={{ fontSize: '14px', color: 'var(--outline)' }} />
          </div>
          <div 
            className="flex-1 p-6 text-[13px] leading-[1.4] terminal-scroll overflow-y-auto space-y-4"
            style={{ color: 'rgba(0, 242, 255, 0.8)', fontFamily: "'Space Mono', monospace" }}
          >
            <div className="space-y-1">
              {TERMINAL_LINES.map((line, index) => (
                <p key={index} style={line.type === 'comment' ? { color: 'var(--secondary)' } : undefined}>
                  {line.content}
                </p>
              ))}
            </div>
            <div 
              className="w-full h-48 rounded-lg border relative overflow-hidden"
              style={{ backgroundColor: 'var(--surface-container-lowest)', borderColor: 'rgba(0, 242, 255, 0.2)' }}
            >
              <div 
                className="absolute inset-0 opacity-40 bg-center bg-cover"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD6rhT3GYQFJOP60cPI3-5q0ywfbq6NDk9uFp9s8_zvXpc5hHKiVbPSkjSf6VZJwQJVy-LjcgfIZyQCy1cZjjdlntMcznZZjmI34NxLmwJEPO7AjMxyiLgzlww9MQe3z5VFIMrWSebgAuJ-tlWCxshvSWSXQQh-ZMM6Y1cHRIUZUg3S6jfKw7AJU7Y0jQFL4fcHIYV6M66341BYzKNPpVOEfXxBhTXyjipvGjQIXsFT5yOPwVPKJsEPJ0XfCre4dTFs0fhVJw3NKQ9-")' }}
              />
              <div className="absolute bottom-2 left-2 flex gap-1 items-end h-8">
                <div className="w-1 h-4 animate-pulse" style={{ backgroundColor: 'rgba(0, 242, 255, 0.6)' }} />
                <div className="w-1 h-6" style={{ backgroundColor: 'rgba(0, 242, 255, 0.6)' }} />
                <div className="w-1 h-3 animate-pulse" style={{ backgroundColor: 'rgba(0, 242, 255, 0.6)' }} />
                <div className="w-1 h-5" style={{ backgroundColor: 'rgba(0, 242, 255, 0.6)' }} />
                <div className="w-1 h-7 animate-pulse delay-75" style={{ backgroundColor: 'rgba(0, 242, 255, 0.6)' }} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/5 rounded border border-white/10">
                <p className="text-[10px] uppercase" style={{ color: 'var(--outline)' }}>Memory Heap</p>
                <p className="text-lg font-bold" style={{ color: 'var(--on-surface)' }}>4.82 TB</p>
              </div>
              <div className="p-3 bg-white/5 rounded border border-white/10">
                <p className="text-[10px] uppercase" style={{ color: 'var(--outline)' }}>Thread Count</p>
                <p className="text-lg font-bold" style={{ color: 'var(--on-surface)' }}>16,384</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
