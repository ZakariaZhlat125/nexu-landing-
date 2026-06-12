'use client';

import { useState } from 'react';
import {
  DashboardOutlined,
  DatabaseOutlined,
  SettingOutlined,
} from '@ant-design/icons';

type TabKey = 'network' | 'data' | 'config';

const navItems = [
  { key: 'network' as TabKey, icon: DashboardOutlined, label: 'Network Overview' },
  { key: 'data' as TabKey, icon: DatabaseOutlined, label: 'Data Silos' },
  { key: 'config' as TabKey, icon: SettingOutlined, label: 'Node Config' },
];

const tabContent: Record<TabKey, { 
  image: string; 
  stat1: { label: string; value: string; change: string }; 
  stat2: { label: string; value: string; status: string };
}> = {
  network: {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    stat1: { label: 'Active Sessions', value: '12,842', change: '+14% since peak' },
    stat2: { label: 'Throughput', value: '4.2 GB/s', status: 'Optimal Performance' },
  },
  data: {
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    stat1: { label: 'Data Nodes', value: '2,048', change: '+8 new nodes' },
    stat2: { label: 'Storage Used', value: '847 TB', status: '72% Capacity' },
  },
  config: {
    image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
    stat1: { label: 'Active Configs', value: '156', change: '3 pending updates' },
    stat2: { label: 'Sync Status', value: '100%', status: 'All Nodes Synced' },
  },
};

export function DashboardSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('network');
  const content = tabContent[activeTab];

  return (
    <section 
      data-section="features"
      className="px-[32px] mb-[80px] py-[80px] relative overflow-hidden"
      style={{ backgroundColor: 'rgba(12, 15, 15, 0.5)' }}
    >
      <div 
        className="absolute top-0 left-0 w-full h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(0, 242, 255, 0.3), transparent)' }}
      ></div>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-[48px]">
          <h2 
            className="text-[48px] leading-[1.1] font-bold tracking-[-0.02em] mb-[12px]"
            style={{ color: 'var(--on-surface)' }}
          >
            Core Dashboard
          </h2>
          <p 
            className="text-[16px] leading-[1.5] max-w-2xl mx-auto"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Unified command interface for the Neon Protocol. Monitor every packet, analyze every trend, and deploy updates globally with a single click.
          </p>
        </div>
        <div className="glass-panel rounded-xl overflow-hidden shadow-2xl relative">
          <div 
            className="flex items-center justify-between px-[24px] py-[12px] border-b"
            style={{ backgroundColor: 'var(--surface-container)', borderColor: 'var(--outline-variant)' }}
          >
            <div className="flex gap-[4px]">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'rgba(255, 180, 171, 0.4)' }}></div>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'rgba(208, 91, 255, 0.4)' }}></div>
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'rgba(0, 242, 255, 0.4)' }}></div>
            </div>
            <div 
              className="text-[13px] leading-[1.4]"
              style={{ color: 'var(--outline)', fontFamily: "'Space Mono', monospace" }}
            >
              NEON_DASHBOARD_V2.04
            </div>
            <div className="w-10"></div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 h-[600px]">
            {/* Sidebar UI */}
            <div 
              className="lg:col-span-3 border-r p-[24px]"
              style={{ borderColor: 'var(--outline-variant)', backgroundColor: 'rgba(18, 20, 20, 0.4)' }}
            >
              <div className="space-y-[24px]">
                <div>
                  <span 
                    className="text-[10px] font-medium tracking-[0.1em] uppercase block mb-[12px]"
                    style={{ color: 'var(--outline)' }}
                  >
                    Navigation
                  </span>
                  <div className="space-y-[4px]">
                    {navItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.key;
                      return (
                        <div 
                          key={item.key}
                          onClick={() => setActiveTab(item.key)}
                          className={`flex items-center gap-[12px] p-[12px] rounded-sm cursor-pointer transition-colors ${
                            isActive ? 'border-l-2' : 'hover:bg-white/5'
                          }`}
                          style={isActive 
                            ? { backgroundColor: 'rgba(0, 242, 255, 0.1)', color: 'var(--primary-container)', borderColor: 'var(--primary-container)' }
                            : { color: 'var(--on-surface-variant)' }
                          }
                        >
                          <Icon style={{ fontSize: '14px' }} />
                          <span className="text-sm font-medium tracking-[0.1em] uppercase">{item.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div 
                  className="p-[24px] border rounded-sm"
                  style={{ backgroundColor: 'rgba(0, 242, 255, 0.05)', borderColor: 'rgba(0, 242, 255, 0.2)' }}
                >
                  <h5 
                    className="text-xs font-medium tracking-[0.1em] uppercase mb-[4px]"
                    style={{ color: 'var(--primary-container)' }}
                  >
                    System Health
                  </h5>
                  <div 
                    className="text-2xl font-bold"
                    style={{ color: 'var(--primary)' }}
                  >
                    99.9%
                  </div>
                  <div className="w-full bg-white/5 h-1 mt-[12px] overflow-hidden">
                    <div 
                      className="h-full w-full animate-pulse"
                      style={{ backgroundColor: 'var(--primary-container)' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
            {/* Main Canvas */}
            <div className="lg:col-span-9 p-[48px] relative overflow-hidden flex flex-col">
              <div className="flex-1 grid grid-cols-2 gap-[24px] items-center justify-center">
                {/* Data Visualization Placeholder */}
                <div 
                  className="col-span-2 relative h-[350px] rounded border flex items-center justify-center"
                  style={{ backgroundColor: 'var(--surface-container-low)', borderColor: 'rgba(58, 73, 75, 0.3)' }}
                >
                  <div className="absolute inset-0 grid grid-cols-12 grid-rows-12 pointer-events-none opacity-10">
                    <div className="col-span-full border-b" style={{ borderColor: 'rgba(58, 73, 75, 0.5)' }}></div>
                    <div className="col-span-full border-b" style={{ borderColor: 'rgba(58, 73, 75, 0.5)' }}></div>
                    <div className="col-span-full border-b" style={{ borderColor: 'rgba(58, 73, 75, 0.5)' }}></div>
                  </div>
                  <img 
                    alt="Data Visualization Dashboard"
                    className="w-full h-full object-cover opacity-60 mix-blend-screen"
                    src={content.image}
                  />
                  {/* Floating Overlay Points */}
                  <div 
                    className="absolute top-1/4 left-1/3 w-2 h-2 rounded-full animate-ping"
                    style={{ backgroundColor: 'var(--primary-container)', boxShadow: '0 0 10px #00f2ff' }}
                  ></div>
                  <div 
                    className="absolute bottom-1/3 right-1/4 w-2 h-2 rounded-full animate-ping"
                    style={{ backgroundColor: 'var(--secondary)', boxShadow: '0 0 10px #ecb1ff', animationDelay: '1s' }}
                  ></div>
                </div>
                <div className="glass-panel p-[24px]">
                  <span 
                    className="text-[10px] font-medium tracking-[0.1em] uppercase block mb-[4px]"
                    style={{ color: 'var(--outline)' }}
                  >
                    {content.stat1.label}
                  </span>
                  <div 
                    className="text-[24px] leading-[1.3] font-bold"
                    style={{ color: 'var(--primary)' }}
                  >
                    {content.stat1.value}
                  </div>
                  <span 
                    className="text-xs"
                    style={{ color: 'var(--primary-container)' }}
                  >
                    {content.stat1.change}
                  </span>
                </div>
                <div className="glass-panel p-[24px]">
                  <span 
                    className="text-[10px] font-medium tracking-[0.1em] uppercase block mb-[4px]"
                    style={{ color: 'var(--outline)' }}
                  >
                    {content.stat2.label}
                  </span>
                  <div 
                    className="text-[24px] leading-[1.3] font-bold"
                    style={{ color: 'var(--secondary)' }}
                  >
                    {content.stat2.value}
                  </div>
                  <span 
                    className="text-xs"
                    style={{ color: 'var(--secondary)' }}
                  >
                    {content.stat2.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div 
        className="absolute bottom-0 left-0 w-full h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(0, 242, 255, 0.3), transparent)' }}
      ></div>
    </section>
  );
}
