'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ShoppingBag, Sparkles, ArrowRight, Gem, Star } from 'lucide-react';
import { useUIStore } from '@/stores/uiStore';

export default function SplashLanding({ onDismiss }: { onDismiss: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<HTMLDivElement[]>([]);
  const lineRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Orbs float in
      orbRefs.current.forEach((orb, i) => {
        if (orb) {
          gsap.fromTo(orb,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.5, delay: i * 0.2, ease: 'power2.out' }
          );
          // Continuous float
          gsap.to(orb, {
            y: `${-20 + i * 10}`,
            x: `${10 - i * 5}`,
            duration: 4 + i,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
            delay: 1,
          });
        }
      });

      // Accent line draws in
      if (lineRef.current) {
        tl.fromTo(lineRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.8, ease: 'power2.inOut' },
          0.3
        );
      }

      // Logo text reveals letter by letter
      if (logoRef.current) {
        const letters = logoRef.current.querySelectorAll('.splash-letter');
        tl.from(letters, {
          y: 80,
          opacity: 0,
          rotateX: -90,
          scale: 0.5,
          stagger: { amount: 0.5, from: 'start' },
          duration: 1,
          ease: 'back.out(1.7)',
          transformPerspective: 800,
        }, 0.5);
      }

      // Tagline words stagger in
      if (taglineRef.current) {
        const words = taglineRef.current.querySelectorAll('.splash-word');
        tl.from(words, {
          y: 30,
          opacity: 0,
          stagger: 0.08,
          duration: 0.7,
          ease: 'power2.out',
        }, 1.2);
      }

      // Badges fade in
      if (badgesRef.current) {
        tl.from(badgesRef.current.children, {
          y: 20,
          opacity: 0,
          scale: 0.9,
          stagger: 0.1,
          duration: 0.6,
        }, 1.6);
      }

      // CTA button slides up
      if (ctaRef.current) {
        tl.from(ctaRef.current, {
          y: 40,
          opacity: 0,
          scale: 0.9,
          duration: 0.7,
          ease: 'back.out(1.4)',
        }, 2);
      }
    }, containerRef);

    return () => ctx.revert();
  }, [mounted]);

  const handleEnter = useCallback(() => {
    setExiting(true);
    // Exit animation
    if (containerRef.current) {
      const ctx = gsap.context(() => {
        gsap.to(containerRef.current!, {
          opacity: 0,
          scale: 1.05,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: onDismiss,
        });
      }, containerRef);
    }
    // Fallback dismiss
    setTimeout(onDismiss, 800);
  }, [onDismiss]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden transition-opacity ${exiting ? 'pointer-events-none' : ''}`}
      style={{ background: 'linear-gradient(135deg, #0c0a09 0%, #1c1917 40%, #0a0908 100%)' }}
    >
      {/* Animated orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ contain: 'strict' }}>
        <div
          ref={(el) => { if (el) orbRefs.current[0] = el; }}
          className="absolute top-[15%] left-[20%] w-[250px] h-[250px] rounded-full opacity-0 will-change-transform"
          style={{ background: 'radial-gradient(circle, rgba(202,138,4,0.12) 0%, transparent 70%)' }}
        />
        <div
          ref={(el) => { if (el) orbRefs.current[1] = el; }}
          className="absolute bottom-[20%] right-[15%] w-[300px] h-[300px] rounded-full opacity-0 will-change-transform"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)' }}
        />
        <div
          ref={(el) => { if (el) orbRefs.current[2] = el; }}
          className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full opacity-0 will-change-transform"
          style={{ background: 'radial-gradient(circle, rgba(251,191,36,0.06) 0%, transparent 60%)' }}
        />
        <div
          ref={(el) => { if (el) orbRefs.current[3] = el; }}
          className="absolute top-[10%] right-[30%] w-[200px] h-[200px] rounded-full opacity-0 will-change-transform"
          style={{ background: 'radial-gradient(circle, rgba(202,138,4,0.08) 0%, transparent 70%)' }}
        />

        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />

        {/* Floating sparkles */}
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute opacity-30"
            style={{
              top: `${15 + i * 18}%`,
              left: `${10 + i * 20}%`,
            }}
          >
            <Sparkles className="w-3 h-3 text-accent-400/30" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        {/* Top accent line */}
        <div className="flex justify-center mb-8">
          <div
            ref={lineRef}
            className="w-24 h-[2px] origin-center opacity-0"
            style={{ background: 'linear-gradient(90deg, transparent, #CA8A04, transparent)' }}
          />
        </div>

        {/* Small badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-500/20 bg-accent-500/5 backdrop-blur-sm">
            <Gem className="w-3.5 h-3.5 text-accent-400" />
            <span className="text-accent-400 text-xs font-semibold tracking-[0.2em] uppercase">Premium Shopping</span>
          </div>
        </div>

        {/* Logo / Brand name */}
        <div ref={logoRef} className="mb-6">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold font-display tracking-tight">
            {'EasyBuy'.split('').map((letter, i) => (
              <span
                key={i}
                className="splash-letter inline-block"
                style={{
                  background: i >= 4
                    ? 'linear-gradient(135deg, #CA8A04, #fbbf24, #CA8A04)'
                    : 'linear-gradient(135deg, #ffffff, #d6d3d1)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>

        {/* Tagline */}
        <div ref={taglineRef} className="mb-10">
          <p className="text-lg sm:text-xl text-luxury-400 font-light leading-relaxed">
            {'Where Quality Meets Innovation'.split(' ').map((word, i) => (
              <span key={i} className="splash-word inline-block mr-[0.3em]">{word}</span>
            ))}
          </p>
        </div>

        {/* Feature badges */}
        <div ref={badgesRef} className="flex flex-wrap justify-center gap-3 mb-10">
          {[
            { icon: ShoppingBag, label: 'Curated Products' },
            { icon: Star, label: 'Top Rated' },
            { icon: Sparkles, label: 'Premium Quality' },
          ].map((badge, i) => (
            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <badge.icon className="w-3.5 h-3.5 text-accent-400" />
              <span className="text-xs font-medium text-luxury-300">{badge.label}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div ref={ctaRef}>
          <button
            onClick={handleEnter}
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-semibold text-luxury-900 overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(202,138,4,0.3)] cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #CA8A04, #fbbf24, #CA8A04)' }}
          >
            <span className="relative z-10 flex items-center gap-3">
              Enter Store
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent-600 via-accent-400 to-accent-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
          <p className="text-luxury-600 text-xs mt-4">Curated collection of premium products</p>
        </div>
      </div>

      {/* Bottom gradient line */}
      <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(202,138,4,0.3), transparent)' }} />
    </div>
  );
}
