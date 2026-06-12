'use client';

import { ArrowRightOutlined } from '@ant-design/icons';

export function BentoGridDeployments() {
  const deployments = [
    {
      tag: 'DEPLOYMENT_ALPHA',
      tagColor: 'secondary',
      title: 'Obsidian Mesh',
      description: 'Implementation of decentralized ledger nodes across 40 edge locations in Tokyo. Seamless synchronization with Neon Core.',
      metricLabel: 'Load Index',
      metricValue: '12.4% Average',
      hasBorder: false,
    },
    {
      tag: 'SYSTEM_CRITICAL',
      tagColor: 'primary',
      title: 'Void Sync',
      description: 'Cloud virtualization for deep-sea mining operations. Harsh environment data recovery protocol execution.',
      metricLabel: 'Data Integrity',
      metricValue: '99.9999% Verified',
      hasBorder: true,
    },
    {
      tag: 'BETA_PROTOCOL',
      tagColor: 'tertiary',
      title: 'Prism Gate',
      description: 'Real-time visual rendering pipeline for global simulation engines. Overcoming cross-continental bandwidth caps.',
      metricLabel: 'Render Thru',
      metricValue: '144 FPS Global',
      hasBorder: false,
    },
  ];

  const getTagStyles = (color: string) => {
    switch (color) {
      case 'secondary':
        return { bg: 'rgba(236, 177, 255, 0.1)', text: 'var(--secondary)' };
      case 'primary':
        return { bg: 'rgba(0, 242, 255, 0.1)', text: 'var(--primary-container)' };
      default:
        return { bg: 'rgba(255, 255, 255, 0.05)', text: 'var(--tertiary-fixed-dim)' };
    }
  };

  return (
    <div data-section="grid">
      <h3 
        className="text-[24px] leading-[1.3] font-semibold mb-[48px] uppercase tracking-widest border-l-4 pl-[24px]"
        style={{ borderColor: 'var(--primary-container)', fontFamily: "'Space Grotesk', sans-serif" }}
      >
        Regional Deployments
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
        {deployments.map((deployment) => {
          const tagStyles = getTagStyles(deployment.tagColor);
          return (
            <div 
              key={deployment.title}
              className={`glass-panel rounded-xl p-[24px] hover:translate-y-[-8px] transition-all duration-300 ${deployment.hasBorder ? 'border-l-4' : ''}`}
              style={{ borderLeftColor: deployment.hasBorder ? 'var(--primary-container)' : undefined }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 0 30px rgba(0, 242, 255, 0.15)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              <div className="mb-[24px]">
                <span 
                  className="text-[10px] leading-[1.0] tracking-widest font-medium uppercase px-[4px] py-1"
                  style={{ 
                    backgroundColor: tagStyles.bg, 
                    color: tagStyles.text,
                    fontFamily: "'Space Mono', monospace"
                  }}
                >
                  {deployment.tag}
                </span>
              </div>
              <h4 
                className="text-[24px] leading-[1.3] font-semibold mb-[8px]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {deployment.title}
              </h4>
              <p 
                className="text-[16px] leading-[1.5] mb-[24px] h-24 overflow-hidden"
                style={{ color: 'var(--on-surface-variant)' }}
              >
                {deployment.description}
              </p>
              <div className="flex justify-between items-end">
                <div 
                  className="text-[13px] leading-[1.4]"
                  style={{ fontFamily: "'Space Mono', monospace" }}
                >
                  <div style={{ color: 'var(--on-surface-variant)' }}>{deployment.metricLabel}</div>
                  <div style={{ color: 'var(--primary-container)' }}>{deployment.metricValue}</div>
                </div>
                <ArrowRightOutlined 
                  style={{ color: 'var(--primary-container)', fontSize: '18px', transform: 'rotate(-45deg)' }} 
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
