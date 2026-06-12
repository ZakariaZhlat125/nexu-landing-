'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface AnimatedBlobProps {
  color?: string;
  size?: number;
  speed?: number;
  className?: string;
}

export function AnimatedBlob({
  color = 'var(--primary)',
  size = 500,
  speed = 8,
  className = '',
}: AnimatedBlobProps) {
  const blobRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !blobRef.current) return;

    const blob = blobRef.current;
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';

    // Create drifting animation
    const tl = gsap.timeline({ repeat: -1, yoyo: true });

    tl.to(blob, {
      x: isRTL ? -80 : 80,
      y: -60,
      scale: 1.1,
      duration: speed,
      ease: 'sine.inOut',
    }).to(blob, {
      x: isRTL ? 60 : -60,
      y: 40,
      scale: 0.95,
      duration: speed * 0.8,
      ease: 'sine.inOut',
    }).to(blob, {
      x: 0,
      y: 0,
      scale: 1,
      duration: speed * 1.2,
      ease: 'sine.inOut',
    });

    return () => {
      tl.kill();
    };
  }, [speed]);

  return (
    <div
      ref={blobRef}
      className={`absolute rounded-full blur-3xl pointer-events-none opacity-30 ${className}`}
      style={{
        background: color,
        width: size,
        height: size,
      }}
    />
  );
}
