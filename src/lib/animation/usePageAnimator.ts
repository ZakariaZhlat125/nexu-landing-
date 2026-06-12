'use client';

import { useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type SectionRole =
  | 'hero' | 'logo-strip' | 'trusted-by' | 'cards' | 'grid'
  | 'features' | 'why-us' | 'work' | 'portfolio' | 'stats'
  | 'numbers' | 'testimonials' | 'cta' | 'final-cta' | 'contact-form'
  | 'heading' | 'process' | 'steps' | 'pricing' | 'faq' | 'generic';

interface AnimationRecipe {
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  staggerSelector?: string;
  stagger?: number;
  effects?: ('splitText' | 'tilt' | 'magnetic' | 'counter' | 'marquee' | 'particle' | 'blob' | 'float')[];
  scrollTrigger?: ScrollTrigger.Vars;
}

interface PageAnimatorOptions {
  root?: HTMLElement | null;
  disable?: SectionRole[];
  recipes?: Partial<Record<SectionRole, AnimationRecipe>>;
  start?: string;
}

const defaultRecipes: Record<SectionRole, AnimationRecipe> = {
  hero: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.15,
    effects: ['splitText', 'magnetic'],
    from: { y: 40, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
  },
  'logo-strip': {
    effects: ['marquee'],
    from: { opacity: 0 },
    to: { opacity: 1, duration: 0.6 },
  },
  'trusted-by': {
    effects: ['marquee'],
    from: { opacity: 0 },
    to: { opacity: 1, duration: 0.6 },
  },
  cards: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.12,
    effects: ['tilt'],
    from: { y: 60, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
  },
  grid: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.08,
    from: { y: 40, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  features: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.1,
    effects: ['float'],
    from: { y: 50, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
  },
  'why-us': {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.1,
    effects: ['float'],
    from: { y: 50, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
  },
  work: {
    from: { scale: 0.95, opacity: 0 },
    to: { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' },
  },
  portfolio: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.1,
    from: { y: 40, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  stats: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.15,
    effects: ['counter'],
    from: { y: 30, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  numbers: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.15,
    effects: ['counter'],
    from: { y: 30, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  testimonials: {
    from: { rotateX: 15, opacity: 0 },
    to: { rotateX: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
  },
  cta: {
    effects: ['blob', 'splitText'],
    from: { y: 50, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
  },
  'final-cta': {
    effects: ['blob', 'splitText', 'magnetic'],
    from: { y: 50, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
  },
  'contact-form': {
    effects: ['magnetic'],
    from: { y: 40, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  heading: {
    effects: ['splitText'],
    from: { y: 30, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  process: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.2,
    from: { x: -30, opacity: 0 },
    to: { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  steps: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.2,
    from: { x: -30, opacity: 0 },
    to: { x: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  pricing: {
    staggerSelector: '[data-animate="stagger"]',
    stagger: 0.1,
    from: { y: 40, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
  },
  faq: {
    from: { height: 0, opacity: 0 },
    to: { height: 'auto', opacity: 1, duration: 0.4, ease: 'power3.out' },
  },
  generic: {
    staggerSelector: '> *',
    stagger: 0.08,
    from: { y: 30, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' },
  },
};

function detectRole(element: HTMLElement): SectionRole | null {
  // 1. Check data-section attribute first
  const explicitRole = element.getAttribute('data-section') as SectionRole | null;
  if (explicitRole && defaultRecipes[explicitRole]) {
    return explicitRole;
  }

  // 2. Check data-animate for explicit recipe override
  const explicitRecipe = element.getAttribute('data-animate');
  if (explicitRecipe && defaultRecipes[explicitRecipe as SectionRole]) {
    return explicitRecipe as SectionRole;
  }

  // 3. Semantic inference
  const tagName = element.tagName.toLowerCase();
  if (tagName === 'header' || element.querySelector('h1')) return 'hero';
  if (tagName === 'blockquote') return 'testimonials';
  if (tagName === 'form' || element.querySelector('form')) return 'contact-form';
  if (tagName === 'figure') return 'work';

  // 4. Class/id heuristic scan
  const classAndId = `${element.className} ${element.id}`.toLowerCase();
  if (classAndId.includes('hero')) return 'hero';
  if (classAndId.includes('logo') || classAndId.includes('trusted')) return 'trusted-by';
  if (classAndId.includes('card')) return 'cards';
  if (classAndId.includes('grid')) return 'grid';
  if (classAndId.includes('feature')) return 'features';
  if (classAndId.includes('stat') || classAndId.includes('number')) return 'stats';
  if (classAndId.includes('testimonial')) return 'testimonials';
  if (classAndId.includes('cta') || classAndId.includes('final')) return 'cta';
  if (classAndId.includes('process') || classAndId.includes('step')) return 'process';
  if (classAndId.includes('faq') || classAndId.includes('accordion')) return 'faq';
  if (classAndId.includes('pricing')) return 'pricing';

  return 'generic';
}

export function usePageAnimator(options: PageAnimatorOptions = {}): void {
  const { root, disable = [], recipes = {}, start = 'top 85%' } = options;
  const containerRef = useRef<HTMLElement | null>(null);

  // Check for reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined' 
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches 
    : false;

  useEffect(() => {
    if (prefersReducedMotion) return;
    containerRef.current = root || document.body;
  }, [root, prefersReducedMotion]);

  useGSAP(() => {
    if (prefersReducedMotion || !containerRef.current) return;

    const container = containerRef.current;
    const sections = container.querySelectorAll<HTMLElement>('[data-section], section, header, footer, article, [class*="section"]');

    sections.forEach((section) => {
      const role = detectRole(section);
      if (!role || disable.includes(role)) return;

      const recipe = recipes[role] || defaultRecipes[role];
      if (!recipe) return;

      // Apply RTL adjustments
      const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
      const fromVars = { ...recipe.from };
      if (isRTL && fromVars.x !== undefined) {
        fromVars.x = -(fromVars.x as number);
      }

      // Main animation
      const tween = gsap.fromTo(section, fromVars, {
        ...recipe.to,
        scrollTrigger: {
          trigger: section,
          start: recipe.scrollTrigger?.start || start,
          toggleActions: 'play none none none',
          ...recipe.scrollTrigger,
        },
      });

      // Stagger children if selector provided
      if (recipe.staggerSelector) {
        const children = section.querySelectorAll<HTMLElement>(recipe.staggerSelector);
        if (children.length > 0) {
          gsap.fromTo(children, fromVars, {
            ...recipe.to,
            stagger: recipe.stagger,
            scrollTrigger: {
              trigger: section,
              start: recipe.scrollTrigger?.start || start,
              toggleActions: 'play none none none',
            },
          });
        }
      }

      return () => {
        tween.kill();
        ScrollTrigger.getAll().forEach(st => {
          if (st.trigger === section) st.kill();
        });
      };
    });
  }, { scope: containerRef, dependencies: [root, disable, recipes, start] });
}

export default usePageAnimator;
