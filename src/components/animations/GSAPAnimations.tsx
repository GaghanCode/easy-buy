'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins (safe for client-side only in Next.js)
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// ═══════════════════════════════════════════════
// GSAP HOOKS
// ═══════════════════════════════════════════════

/**
 * useGSAPScrollReveal - Reveals elements on scroll with configurable animation
 */
export function useGSAPScrollReveal(options?: {
  y?: number;
  x?: number;
  opacity?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  start?: string;
  rotateX?: number;
  rotateY?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const children = ref.current!.querySelectorAll('[data-gsap-reveal]');
      if (children.length === 0) {
        gsap.from(ref.current!, {
          y: options?.y ?? 60,
          opacity: options?.opacity ?? 0,
          scale: options?.scale ?? 1,
          duration: options?.duration ?? 1,
          ease: options?.ease ?? 'power3.out',
          rotateX: options?.rotateX ?? 0,
          scrollTrigger: {
            trigger: ref.current!,
            start: options?.start ?? 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      } else {
        gsap.from(children, {
          y: options?.y ?? 60,
          x: options?.x ?? 0,
          opacity: options?.opacity ?? 0,
          scale: options?.scale ?? 1,
          duration: options?.duration ?? 0.8,
          stagger: options?.stagger ?? 0.1,
          ease: options?.ease ?? 'power3.out',
          rotateX: options?.rotateX ?? 0,
          rotateY: options?.rotateY ?? 0,
          scrollTrigger: {
            trigger: ref.current!,
            start: options?.start ?? 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      }
    }, ref);
    return () => ctx.revert();
  }, [options?.y, options?.x, options?.opacity, options?.scale, options?.duration, options?.stagger, options?.ease, options?.start, options?.rotateX, options?.rotateY]);

  return ref;
}

/**
 * useGSAPTextSplit - Splits text into characters/words and animates them
 */
export function useGSAPTextSplit(options?: {
  type?: 'chars' | 'words';
  y?: number;
  opacity?: number;
  stagger?: number;
  duration?: number;
  ease?: string;
  start?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const text = ref.current!.textContent || '';
      ref.current!.innerHTML = '';
      const splitBy = options?.type === 'words' ? ' ' : '';
      const items = splitBy ? text.split(splitBy) : text.split('');

      items.forEach((item, i) => {
        const span = document.createElement('span');
        span.style.display = 'inline-block';
        span.style.willChange = 'transform, opacity';
        if (splitBy) {
          span.textContent = item + (i < items.length - 1 ? ' ' : '');
        } else {
          span.innerHTML = item === ' ' ? '&nbsp;' : item;
        }
        span.className = 'gsap-char';
        ref.current!.appendChild(span);
      });

      gsap.from(ref.current!.querySelectorAll('.gsap-char'), {
        y: options?.y ?? 80,
        opacity: options?.opacity ?? 0,
        rotateX: -90,
        stagger: options?.stagger ?? 0.02,
        duration: options?.duration ?? 0.8,
        ease: options?.ease ?? 'back.out(1.7)',
        delay: options?.delay ?? 0,
        scrollTrigger: {
          trigger: ref.current!,
          start: options?.start ?? 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [options?.type, options?.y, options?.opacity, options?.stagger, options?.duration, options?.ease, options?.start, options?.delay]);

  return ref;
}

/**
 * useGSAPParallax - Creates parallax scrolling effect
 */
export function useGSAPParallax(speed?: number) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current!, {
        yPercent: -(speed ?? 30),
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current!,
          scrub: 1,
          start: 'top bottom',
          end: 'bottom top',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [speed]);

  return ref;
}

/**
 * useGSAPHorizontalScroll - Pins section and scrolls horizontally
 */
export function useGSAPHorizontalScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !trackRef.current) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const scrollWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current!,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return { sectionRef, trackRef };
}

/**
 * useGSAPMagnetic - Magnetic cursor effect for buttons
 */
export function useGSAPMagnetic(strength?: number) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const str = strength ?? 0.3;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, { x: x * str, y: y * str, duration: 0.4, ease: 'power2.out' });
    };

    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return ref;
}

/**
 * useGSAPScaleOnScroll - Scale element based on scroll position
 */
export function useGSAPScaleOnScroll(options?: {
  from?: number;
  to?: number;
  start?: string;
  end?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    el.style.willChange = 'transform, opacity';
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: options?.from ?? 0.8, opacity: 0 },
        {
          scale: options?.to ?? 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: options?.start ?? 'top 85%',
            end: options?.end ?? 'top 30%',
            scrub: 1,
          },
          onComplete: () => { el.style.willChange = 'auto'; },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, [options?.from, options?.to, options?.start, options?.end]);

  return ref;
}

/**
 * useGSAPStaggerGrid - Animates grid items with staggered entrance
 */
export function useGSAPStaggerGrid(options?: {
  y?: number;
  opacity?: number;
  scale?: number;
  stagger?: { amount?: number; from?: 'start' | 'center' | 'end' | 'random'; each?: number };
  duration?: number;
  ease?: string;
  start?: string;
  rotateY?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const children = Array.from(ref.current!.children);
      if (children.length === 0) return;
      gsap.from(children, {
        y: options?.y ?? 80,
        opacity: options?.opacity ?? 0,
        scale: options?.scale ?? 0.9,
        rotateY: options?.rotateY ?? 0,
        duration: options?.duration ?? 0.8,
        ease: options?.ease ?? 'power3.out',
        stagger: options?.stagger
          ? {
              amount: options.stagger.amount ?? 0.4,
              from: options.stagger.from ?? 'start',
              each: options.stagger.each ?? 0.1,
            }
          : 0.1,
        scrollTrigger: {
          trigger: ref.current!,
          start: options?.start ?? 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [options?.y, options?.opacity, options?.scale, options?.stagger, options?.duration, options?.ease, options?.start, options?.rotateY]);

  return ref;
}

/**
 * useGSAPPinAndReveal - Pins a section and reveals content progressively
 */
export function useGSAPPinAndReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const items = Array.from(ref.current!.querySelectorAll('[data-gsap-pin-item]'));
      if (items.length === 0) return;
      items.forEach((item, i) => {
        gsap.from(item, {
          y: 100,
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return ref;
}

/**
 * useGSAPMarquee - Continuous horizontal scroll animation
 */
export function useGSAPMarquee(speed?: number) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      const el = ref.current!;
      const width = el.scrollWidth / 2;
      gsap.to(el, {
        x: -width,
        duration: speed ?? 20,
        ease: 'none',
        repeat: -1,
      });
    }, ref);
    return () => ctx.revert();
  }, [speed]);

  return ref;
}

/**
 * useGSAPCounter - Animates numbers counting up
 */
export function useGSAPCounter(end: number, suffix?: string) {
  const ref = useRef<HTMLSpanElement>(null);
  const objRef = useRef({ val: 0 });

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(objRef.current, {
        val: end,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current!,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = Math.round(objRef.current.val).toLocaleString() + (suffix ?? '');
          }
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [end, suffix]);

  return ref;
}

// ═══════════════════════════════════════════════
// GSAP WRAPPER COMPONENTS
// ═══════════════════════════════════════════════

import React from 'react';

/**
 * GSAPReveal - Wrapper component for scroll-triggered reveal
 */
export function GSAPReveal({
  children,
  y = 60,
  x = 0,
  opacity = 0,
  scale = 1,
  duration = 1,
  stagger = 0.15,
  ease = 'power3.out',
  start = 'top 85%',
  rotateX = 0,
  rotateY = 0,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  y?: number;
  x?: number;
  opacity?: number;
  scale?: number;
  duration?: number;
  stagger?: number;
  ease?: string;
  start?: string;
  rotateX?: number;
  rotateY?: number;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    el.style.willChange = 'transform, opacity';
    const ctx = gsap.context(() => {
      gsap.from(el, {
        y,
        x,
        opacity,
        scale,
        duration,
        ease,
        delay,
        rotateX,
        rotateY,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
        onComplete: () => { el.style.willChange = 'auto'; },
      });
    }, ref);
    return () => ctx.revert();
  }, [y, x, opacity, scale, duration, ease, start, rotateX, rotateY, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * GSAPStagger - Wrapper for staggered grid animations
 */
export function GSAPStagger({
  children,
  y = 80,
  opacity = 0,
  scale = 0.9,
  duration = 0.8,
  ease = 'power3.out',
  start = 'top 80%',
  staggerAmount = 0.5,
  staggerFrom = 'start',
  className = '',
  rotateY = 0,
}: {
  children: React.ReactNode;
  y?: number;
  opacity?: number;
  scale?: number;
  duration?: number;
  ease?: string;
  start?: string;
  staggerAmount?: number;
  staggerFrom?: 'start' | 'center' | 'end' | 'random';
  className?: string;
  rotateY?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    const children = Array.from(el.children) as HTMLElement[];
    if (children.length === 0) return;
    children.forEach(c => { c.style.willChange = 'transform, opacity'; });
    const ctx = gsap.context(() => {
      gsap.from(children, {
        y,
        opacity,
        scale,
        rotateY,
        duration,
        ease,
        stagger: { amount: staggerAmount, from: staggerFrom },
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
        onComplete: () => { children.forEach(c => { c.style.willChange = 'auto'; }); },
      });
    }, ref);
    return () => ctx.revert();
  }, [y, opacity, scale, duration, ease, start, staggerAmount, staggerFrom, rotateY]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * GSAPTextReveal - Animated text reveal with character splitting
 */
export function GSAPTextReveal({
  text,
  className = '',
  type = 'chars',
  y = 80,
  stagger = 0.02,
  duration = 0.8,
  ease = 'back.out(1.7)',
  start = 'top 85%',
  delay = 0,
  as: Tag = 'h2',
}: {
  text: string;
  className?: string;
  type?: 'chars' | 'words';
  y?: number;
  stagger?: number;
  duration?: number;
  ease?: string;
  start?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}) {
  const ref = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;
    const ctx = gsap.context(() => {
      const el = ref.current!;
      el.innerHTML = '';
      const items = type === 'words' ? text.split(' ') : text.split('');

      items.forEach((item, i) => {
        const wrapper = document.createElement('span');
        wrapper.style.display = 'inline-block';
        wrapper.style.overflow = 'hidden';
        wrapper.style.verticalAlign = 'top';

        const inner = document.createElement('span');
        inner.style.display = 'inline-block';
        inner.style.willChange = 'transform, opacity';
        inner.className = 'gsap-split-item';
        inner.innerHTML = type === 'words'
          ? item + (i < items.length - 1 ? '&nbsp;' : '')
          : item === ' ' ? '&nbsp;' : item;

        wrapper.appendChild(inner);
        el.appendChild(wrapper);
      });

      gsap.from(el.querySelectorAll('.gsap-split-item'), {
        y,
        opacity: 0,
        rotateX: -80,
        stagger,
        duration,
        ease,
        delay,
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [mounted, text, type, y, stagger, duration, ease, start, delay]);

  // Before mount: render plain text (matches server). After mount: empty container for GSAP to fill.
  return React.createElement(Tag, { ref, className, 'aria-label': text, suppressHydrationWarning: true },
    mounted ? null : text
  );
}

/**
 * GSAPHorizontalMarquee - Infinite horizontal scrolling text
 */
export function GSAPHorizontalMarquee({
  items,
  speed = 25,
  className = '',
  separator,
}: {
  items: string[];
  speed?: number;
  className?: string;
  separator?: React.ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const ctx = gsap.context(() => {
      const el = trackRef.current!;
      const totalWidth = el.scrollWidth / 2;
      gsap.to(el, {
        x: -totalWidth,
        duration: speed,
        ease: 'none',
        repeat: -1,
      });
    }, trackRef);
    return () => ctx.revert();
  }, [speed]);

  const content = items.map((item, i) => (
    <span key={i} className="inline-flex items-center gap-4 whitespace-nowrap">
      {item}
      {separator && <span className="opacity-40">{separator}</span>}
    </span>
  ));

  return (
    <div className="overflow-hidden">
      <div ref={trackRef} className={`inline-flex gap-8 ${className}`}>
        {content}
        {content}
      </div>
    </div>
  );
}

/**
 * GSAPCounter - Animated counting number
 */
export function GSAPCounter({ value, suffix = '', className = '' }: { value: number; suffix?: string; className?: string }) {
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const objRef = useRef({ val: 0 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !ref.current) return;
    const el = ref.current;
    el.style.willChange = 'transform, opacity';
    const ctx = gsap.context(() => {
      gsap.to(objRef.current, {
        val: value,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          if (el) {
            el.textContent = Math.round(objRef.current.val).toLocaleString() + suffix;
          }
        },
        onComplete: () => { el.style.willChange = 'auto'; },
      });
    }, ref);
    return () => ctx.revert();
  }, [mounted, value, suffix]);

  // Before mount: show formatted number (matches server). After mount: GSAP animates it.
  return <span ref={ref} className={className} suppressHydrationWarning>{mounted ? '0' + suffix : value.toLocaleString() + suffix}</span>;
}

/**
 * GSAPMagnetic - Magnetic hover effect wrapper
 */
export function GSAPMagnetic({
  children,
  strength = 0.3,
  className = '',
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useGSAPMagnetic(strength);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * GSAPParallax - Parallax wrapper
 */
export function GSAPParallax({
  children,
  speed = 30,
  className = '',
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}) {
  const ref = useGSAPParallax(speed);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * GSAPScaleOnScroll - Scale on scroll wrapper
 */
export function GSAPScaleOnScroll({
  children,
  from = 0.8,
  to = 1,
  start = 'top 85%',
  end = 'top 30%',
  className = '',
}: {
  children: React.ReactNode;
  from?: number;
  to?: number;
  start?: string;
  end?: string;
  className?: string;
}) {
  const ref = useGSAPScaleOnScroll({ from, to, start, end });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
