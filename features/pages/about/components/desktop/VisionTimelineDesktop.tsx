'use client';

import { 
  CheckCircleOutlined, 
  ClockCircleOutlined, 
  FieldTimeOutlined 
} from '@ant-design/icons';
import { VISION_TIMELINE } from '../../constants/about.constants';

export function VisionTimelineDesktop() {
  const getStatusInfo = (status: 'deployed' | 'processing' | 'staged') => {
    switch (status) {
      case 'deployed':
        return { 
          Icon: CheckCircleOutlined, 
          text: 'DEPLOYED', 
          color: 'var(--primary-container)',
          animate: false 
        };
      case 'processing':
        return { 
          Icon: ClockCircleOutlined, 
          text: 'PROCESSING', 
          color: 'var(--secondary)',
          animate: true 
        };
      case 'staged':
        return { 
          Icon: FieldTimeOutlined, 
          text: 'STAGED_FOR_2026', 
          color: 'var(--on-surface-variant)',
          animate: false 
        };
    }
  };

  const getCardStyles = (color: 'primary' | 'secondary' | 'tertiary') => {
    switch (color) {
      case 'primary':
        return { borderColor: undefined, opacity: 1, hoverBorder: 'rgba(0, 242, 255, 0.5)' };
      case 'secondary':
        return { borderColor: 'rgba(236, 177, 255, 0.2)', opacity: 1, hoverBorder: 'rgba(236, 177, 255, 0.5)' };
      case 'tertiary':
        return { borderColor: undefined, opacity: 0.6, hoverBorder: undefined };
    }
  };

  const getPhaseColor = (color: 'primary' | 'secondary' | 'tertiary') => {
    switch (color) {
      case 'primary':
        return 'var(--primary-container)';
      case 'secondary':
        return 'var(--secondary)';
      case 'tertiary':
        return 'var(--on-surface-variant)';
    }
  };

  return (
    <section data-section="cards" className="px-[32px] py-[80px] max-w-screen-2xl mx-auto">
      <div className="mb-[48px]">
        <h2 
          className="text-[48px] leading-[1.1] tracking-[-0.02em] font-bold mb-[8px]"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Vision Timeline
        </h2>
        <div 
          className="h-1 w-24"
          style={{ backgroundColor: 'var(--primary-container)', boxShadow: '0 0 10px #00f2ff' }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
        {VISION_TIMELINE.map((item) => {
          const statusInfo = getStatusInfo(item.status);
          const cardStyles = getCardStyles(item.color);
          const Icon = statusInfo.Icon;

          return (
            <div key={item.year} className="relative group">
              <div 
                className="absolute -top-6 -left-4 text-[64px] font-bold transition-colors"
                style={{ 
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: 'rgba(0, 242, 255, 0.1)'
                }}
              >
                {item.year}
              </div>
              <div 
                className="glass-panel p-[48px] rounded-xl h-full flex flex-col transition-all duration-500"
                style={{ 
                  borderColor: cardStyles.borderColor,
                  opacity: cardStyles.opacity
                }}
                onMouseEnter={(e) => {
                  if (cardStyles.hoverBorder) {
                    e.currentTarget.style.borderColor = cardStyles.hoverBorder;
                  }
                  if (cardStyles.opacity < 1) {
                    e.currentTarget.style.opacity = '1';
                  }
                }}
                onMouseLeave={(e) => {
                  if (cardStyles.borderColor) {
                    e.currentTarget.style.borderColor = cardStyles.borderColor;
                  } else {
                    e.currentTarget.style.borderColor = '';
                  }
                  if (cardStyles.opacity < 1) {
                    e.currentTarget.style.opacity = String(cardStyles.opacity);
                  }
                }}
              >
                <span 
                  className="text-[12px] leading-[1.0] tracking-[0.1em] font-medium uppercase mb-[24px]"
                  style={{ color: getPhaseColor(item.color), fontFamily: "'Space Mono', monospace" }}
                >
                  {item.phase}
                </span>
                <h4 
                  className="text-[24px] leading-[1.3] font-semibold mb-[24px]"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {item.title}
                </h4>
                <p 
                  className="text-[16px] leading-[1.5] flex-grow"
                  style={{ color: 'var(--on-surface-variant)' }}
                >
                  {item.description}
                </p>
                <div className="mt-[24px] flex items-center gap-[4px]">
                  <Icon 
                    className={statusInfo.animate ? 'animate-pulse' : ''}
                    style={{ color: statusInfo.color, fontSize: '18px' }} 
                  />
                  <span 
                    className="text-[13px] leading-[1.4]"
                    style={{ color: statusInfo.color, fontFamily: "'Space Mono', monospace" }}
                  >
                    {statusInfo.text}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
