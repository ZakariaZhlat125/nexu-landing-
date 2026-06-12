'use client';

import { LockOutlined, SendOutlined } from '@ant-design/icons';
import { TerminalAccess } from '../TerminalAccess';
import { NodeLocations } from '../NodeLocations';
import { StatsBar } from '../StatsBar';
import { useState } from 'react';

export function ContactDesktop() {
  const [activeVector, setActiveVector] = useState('STRATEGIC_PARTNER');

  return (
    <main className="pt-[80px] min-h-screen px-[32px] max-w-7xl mx-auto flex flex-col gap-[48px] pb-[80px]">
      {/* Hero Section */}
      <section data-section="hero" className="mt-[48px]">
        <div className="flex flex-col gap-[4px]">
          <span 
            className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase tracking-widest"
            style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
          >
            Encryption Level: Sigma-9
          </span>
          <h1 
            className="text-[48px] leading-[1.1] tracking-[-0.02em] font-bold"
            style={{ color: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            Initialize Contact
          </h1>
          <p 
            className="text-[18px] leading-[1.6] max-w-2xl"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Establish a secure uplink with the NexusSaaS architecture. Select your communication vector below to begin the handshake protocol.
          </p>
        </div>
      </section>

      {/* Main Interaction Grid */}
      <div data-section="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-[24px]">
        {/* Protocol Submission (Form) */}
        <div className="lg:col-span-7 glass-panel p-[24px] flex flex-col gap-[24px] relative overflow-hidden">
          <div className="hazard-stripe absolute top-0 left-0 w-full h-1 opacity-50" />
          <div className="flex justify-between items-center border-b border-white/10 pb-[4px]">
            <h3 
              className="text-[24px] leading-[1.3] font-semibold flex items-center gap-[4px]"
              style={{ color: 'var(--primary)', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <LockOutlined style={{ color: 'var(--primary-container)', fontSize: '20px' }} />
              Protocol Submission
            </h3>
            <span 
              className="text-[13px] leading-[1.4]"
              style={{ color: 'rgba(0, 242, 255, 0.6)', fontFamily: "'Space Mono', monospace" }}
            >
              STATUS: UPLINK_READY
            </span>
          </div>
          
          {/* Inline Form */}
          <form className="flex flex-col gap-[24px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[24px]">
              <div className="flex flex-col gap-[4px]">
                <label 
                  className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                  style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
                >
                  ENTITY_IDENTIFIER
                </label>
                <input 
                  className="bg-white/5 border-b-2 focus:ring-0 py-[12px] transition-all outline-none text-[16px] leading-[1.5]"
                  style={{ borderColor: 'rgba(132, 148, 149, 0.3)', color: 'var(--on-surface)' }}
                  placeholder="Enter name or corp..."
                  type="text"
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary-container)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(132, 148, 149, 0.3)'}
                />
              </div>
              <div className="flex flex-col gap-[4px]">
                <label 
                  className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                  style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
                >
                  UPLINK_ADDRESS
                </label>
                <input 
                  className="bg-white/5 border-b-2 focus:ring-0 py-[12px] transition-all outline-none text-[16px] leading-[1.5]"
                  style={{ borderColor: 'rgba(132, 148, 149, 0.3)', color: 'var(--on-surface)' }}
                  placeholder="email@protocol.nexus"
                  type="email"
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary-container)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(132, 148, 149, 0.3)'}
                />
              </div>
            </div>
            <div className="flex flex-col gap-[4px]">
              <label 
                className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
              >
                DATA_VECTOR
              </label>
              <div className="flex flex-wrap gap-[12px]">
                {['STRATEGIC_PARTNER', 'SYSTEM_INTEGRATION', 'MEDIA_UPLINK'].map((vector) => (
                  <button
                    key={vector}
                    type="button"
                    className="px-[24px] py-[4px] border text-[13px] leading-[1.4] transition-all"
                    style={{ 
                      borderColor: activeVector === vector ? 'var(--primary-container)' : 'rgba(132, 148, 149, 0.3)',
                      color: activeVector === vector ? 'var(--primary-container)' : 'var(--on-surface-variant)',
                      fontFamily: "'Space Mono', monospace",
                      backgroundColor: activeVector === vector ? 'rgba(0, 242, 255, 0.1)' : 'transparent'
                    }}
                    onClick={() => setActiveVector(vector)}
                  >
                    {vector}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-[4px]">
              <label 
                className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase"
                style={{ color: 'var(--on-surface-variant)', fontFamily: "'Space Mono', monospace" }}
              >
                TRANSMISSION_PAYLOAD
              </label>
              <textarea 
                className="bg-white/5 border focus:ring-0 p-[12px] transition-all outline-none resize-none text-[16px] leading-[1.5]"
                style={{ borderColor: 'rgba(132, 148, 149, 0.3)', color: 'var(--on-surface)' }}
                placeholder="Encode your message here..."
                rows={4}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary-container)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(132, 148, 149, 0.3)'}
              />
            </div>
            <button 
              type="submit"
              className="w-full py-[12px] flex items-center justify-center gap-[12px] text-[24px] leading-[1.3] font-semibold transition-all"
              style={{ 
                backgroundColor: 'var(--primary-container)', 
                color: 'var(--on-primary)',
                fontFamily: "'Space Grotesk', sans-serif"
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 25px rgba(0, 242, 255, 0.4)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              <SendOutlined style={{ fontSize: '20px' }} />
              EXECUTE TRANSMISSION
            </button>
          </form>
        </div>

        {/* Terminal Access & Nodes */}
        <div className="lg:col-span-5 flex flex-col gap-[24px]">
          <TerminalAccess />
          <NodeLocations />
        </div>
      </div>

      {/* Map Section */}
      <section className="glass-panel w-full h-[400px] overflow-hidden relative">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full" style={{ backgroundColor: '#0c0f0f' }}>
            <img 
              alt="Node Map"
              className="w-full h-full object-cover opacity-30 grayscale contrast-125"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJMO4Bp_CJvv4-dWiQZLzQEskOJe6WEfNVSPqpSR4rysAOVy7qLI_Vol_IZzHZenSBI1o3YdgNeeRQ1pFH0ymPRs1OJRCJcovjkv9le0CZ7-EHZG5BrAPC9gHRmq3r9hJmytrTWSQGxDOc7XJyK1n0xSCyIWNHciuwtmI6y7AizKowoZV58vAXZkhsBrXECw6--IehupaloFIFVdrscBZyRSW-EqYTc-dvbXcunIfBwFP8z1MXpHsaDzj8yVOhowEAKCP006PPt6vk"
            />
            <div 
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, #121414, transparent, transparent)' }}
            />
            <div 
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to right, #121414, transparent, #121414)' }}
            />
          </div>
        </div>
        <div className="relative z-10 p-[24px] h-full flex flex-col justify-end">
          <div 
            className="flex items-center gap-[12px] backdrop-blur-md p-[12px] border w-fit"
            style={{ backgroundColor: 'rgba(18, 20, 20, 0.8)', borderColor: 'rgba(0, 242, 255, 0.3)' }}
          >
            <div 
              className="w-3 h-3 animate-pulse rounded-full"
              style={{ backgroundColor: 'var(--primary-container)' }}
            />
            <span 
              className="text-[13px] leading-[1.4]"
              style={{ color: 'var(--primary-container)', fontFamily: "'Space Mono', monospace" }}
            >
              GLOBAL_MESH_LIVE_SIGNAL
            </span>
          </div>
        </div>
      </section>

      <StatsBar />
    </main>
  );
}
