'use client';

import { 
  ArrowRightOutlined, 
  CheckCircleOutlined,
  HddOutlined,
  SafetyOutlined,
  ApiOutlined,
} from '@ant-design/icons';
import { CAPABILITY_CARDS } from '../../constants/home.constants';

const iconMap: Record<string, React.ComponentType<{ style?: React.CSSProperties }>> = {
  memory: HddOutlined,
  shield_locked: SafetyOutlined,
  hub: ApiOutlined,
};

export function CapabilitiesDesktop() {
  const getColorStyles = (color: 'primary' | 'secondary' | 'tertiary') => {
    switch (color) {
      case 'primary':
        return {
          iconBg: 'rgba(0, 242, 255, 0.1)',
          iconBorder: 'rgba(0, 242, 255, 0.2)',
          iconColor: 'var(--primary-container)',
          checkColor: 'var(--primary-container)',
          hoverBorder: 'rgba(0, 242, 255, 0.5)',
          hoverShadow: '0 0 15px rgba(0, 242, 255, 0.2)',
        };
      case 'secondary':
        return {
          iconBg: 'rgba(236, 177, 255, 0.1)',
          iconBorder: 'rgba(236, 177, 255, 0.2)',
          iconColor: 'var(--secondary)',
          checkColor: 'var(--secondary)',
          hoverBorder: 'rgba(236, 177, 255, 0.5)',
          hoverShadow: '0 0 15px rgba(236, 177, 255, 0.2)',
        };
      case 'tertiary':
        return {
          iconBg: 'rgba(200, 197, 209, 0.1)',
          iconBorder: 'rgba(200, 197, 209, 0.2)',
          iconColor: 'var(--tertiary-fixed-dim)',
          checkColor: 'var(--tertiary-fixed-dim)',
          hoverBorder: 'rgba(200, 197, 209, 0.5)',
          hoverShadow: '0 0 15px rgba(200, 197, 209, 0.2)',
        };
    }
  };

  return (
    <section data-section="features" className="max-w-[1280px] w-full px-6 py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 
            className="text-[24px] leading-[1.3] font-semibold mb-4 uppercase tracking-widest"
            style={{ color: 'var(--primary-container)' }}
          >
            Core Capabilities
          </h2>
          <p 
            className="text-[18px] leading-[1.6]"
            style={{ color: 'var(--on-surface-variant)' }}
          >
            Our proprietary engine architecture leverages the latest in quantum computation and neural routing to provide unmatched scalability.
          </p>
        </div>
        <a 
          className="flex items-center gap-2 hover:underline font-bold"
          style={{ color: 'var(--primary-container)' }}
          href="#"
        >
          View Full Specs
          <ArrowRightOutlined />
        </a>
      </div>

      <div data-animate="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {CAPABILITY_CARDS.map((card) => {
          const colors = getColorStyles(card.color);
          const IconComponent = iconMap[card.icon] || HddOutlined;
          return (
            <div
              key={card.id}
              className="glass-panel p-8 rounded-xl flex flex-col gap-6 transition-all group cursor-pointer"
              style={{ 
                ['--hover-border' as string]: colors.hoverBorder,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = colors.hoverBorder;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '';
              }}
            >
              <div 
                className="size-14 rounded-lg flex items-center justify-center border group-hover:shadow-lg transition-shadow"
                style={{ 
                  backgroundColor: colors.iconBg, 
                  borderColor: colors.iconBorder,
                  color: colors.iconColor,
                }}
              >
                <IconComponent style={{ fontSize: '30px' }} />
              </div>
              <div className="space-y-3">
                <h3 
                  className="text-xl font-bold"
                  style={{ color: 'var(--on-surface)', fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  {card.title}
                </h3>
                <p 
                  className="text-[16px] leading-[1.5]"
                  style={{ color: 'var(--on-surface-variant)' }}
                >
                  {card.description}
                </p>
              </div>
              <ul 
                className="space-y-2 mt-auto pt-4 border-t"
                style={{ borderColor: 'var(--outline-variant)' }}
              >
                {card.features.map((feature, index) => (
                  <li 
                    key={index} 
                    className="flex items-center gap-2 text-sm"
                    style={{ color: 'var(--outline)' }}
                  >
                    <CheckCircleOutlined style={{ fontSize: '12px', color: colors.checkColor }} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
