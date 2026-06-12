'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ReactNode } from 'react';

interface FloatingIconProps {
  children: ReactNode;
  duration?: number;
  y?: number;
  className?: string;
}

export function FloatingIcon({
  children,
  duration = 3,
  y = -4,
  className = '',
}: FloatingIconProps) {
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !iconRef.current) return;

    const icon = iconRef.current;

    // Create floating yoyo animation
    const tween = gsap.to(icon, {
      y,
      repeat: -1,
      yoyo: true,
      duration,
      ease: 'sine.inOut',
    });

    return () => {
      tween.kill();
    };
  }, [duration, y]);

  return (
    <div ref={iconRef} className={className}>
      {children}
    </div>
  );
}
