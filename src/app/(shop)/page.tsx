'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowRight, Truck, Shield, Headphones, RotateCcw, Star, Sparkles, ShoppingBag, ArrowUpRight, Zap, TrendingUp, Award, Gem, MapPin, Clock, Flame, ChevronRight, Gift, Percent, CreditCard, Package, Timer, ArrowLeft, HandHeart } from 'lucide-react';
import { HeroIllustration } from '@/components/animations/SVGAnimations';
import { FadeInOnScroll, AnimatedCounter, MagneticButton, TextReveal, SpotlightCard, TiltCard, MarqueeStrip, ParallaxSection, GlowButton } from '@/components/animations/MotionComponents';
import { GSAPTextReveal, GSAPStagger, GSAPReveal, GSAPCounter, GSAPMagnetic, GSAPHorizontalMarquee, GSAPParallax, GSAPScaleOnScroll } from '@/components/animations/GSAPAnimations';
import ProductCard from '@/components/product/ProductCard';
import { MOCK_PRODUCTS } from '@/lib/mock-products';
import type { IProduct } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { useAuthStore } from '@/stores/authStore';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const BRANDS = ['Premium Quality', 'Free Shipping', '30-Day Returns', 'Secure Checkout', '24/7 Support', 'Best Prices', 'Curated Selection', 'Trusted by 50K+'];
const CATEGORY_ICONS = ['💻', '👕', '⌚', '🏠', '⚽', '📚'];
const CATEGORY_COLORS = ['from-blue-500/20 to-blue-600/5', 'from-pink-500/20 to-pink-600/5', 'from-amber-500/20 to-amber-600/5', 'from-green-500/20 to-green-600/5', 'from-red-500/20 to-red-600/5', 'from-purple-500/20 to-purple-600/5'];

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, targetDate.getTime() - Date.now());
      setTimeLeft({
        hours: Math.floor(diff / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return timeLeft;
}

function FloatingProductCard({ product, delay, x, y }: { product: IProduct; delay: number; x: string; y: string }) {
  const hasImage = product.images?.length > 0 && product.images[0] !== '';
  return (
    <div
      className="absolute floating-card"
      style={{ left: x, top: y, '--float-delay': `${delay}s`, '--float-duration': `${4 / (0.5 + delay)}s` } as React.CSSProperties}
    >
      <div
        className="w-36 sm:w-44 rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-white/10 backdrop-blur-sm cursor-pointer transition-transform duration-300 hover:scale-[1.08]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="aspect-square bg-luxury-100 dark:bg-surface-700 relative overflow-hidden">
          {hasImage ? (
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-luxury-100 to-luxury-200 dark:from-surface-700 dark:to-surface-800">
              <Package className="w-8 h-8 text-luxury-300" />
            </div>
          )}
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent p-2">
            <p className="text-white text-[10px] font-semibold truncate">{product.name}</p>
            <p className="text-accent-400 text-xs font-bold">₹{product.price.toFixed(2)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<IProduct[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef<HTMLDivElement>(null);
  const flashDealsSectionRef = useRef<HTMLElement>(null);
  const flashDealsRef = useRef<HTMLDivElement>(null);
  const featuredSectionRef = useRef<HTMLElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const trendingSectionRef = useRef<HTMLElement>(null);
  const trendingRef = useRef<HTMLDivElement>(null);
  const { user, isAuthenticated } = useAuthStore();

  // Flash deals countdown — ends in 8 hours from page load
  const [dealEnd] = useState(() => new Date(Date.now() + 8 * 3600000));
  const countdown = useCountdown(dealEnd);

  // Scroll-based parallax for hero
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const flashDeals = MOCK_PRODUCTS.filter(p => p.comparePrice).slice(0, 8);

  // GSAP: Flash Deals - horizontal scroll pinned section
  useEffect(() => {
    if (!flashDealsRef.current || !flashDealsSectionRef.current) return;
    const ctx = gsap.context(() => {
      const track = flashDealsRef.current!;
      const section = flashDealsSectionRef.current!;

      // Animate each card entrance as it scrolls into view horizontally
      gsap.from(track.children, {
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
        x: 120,
        opacity: 0,
        rotateY: -15,
        scale: 0.85,
        duration: 0.8,
        stagger: { amount: 0.5, from: 'start' },
        ease: 'back.out(1.4)',
        transformPerspective: 1200,
      });

      // Horizontal scroll: pin section and translate track on vertical scroll
      const totalScroll = track.scrollWidth - section.offsetWidth;
      gsap.to(track, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${totalScroll}`,
          invalidateOnRefresh: true,
        },
      });
    }, flashDealsSectionRef);
    return () => ctx.revert();
  }, []);

  // GSAP: Featured Products — professional scrub-linked scroll reveal
  useEffect(() => {
    if (!featuredRef.current || !featuredSectionRef.current) return;
    const ctx = gsap.context(() => {
      const cards = featuredRef.current!.children;
      const section = featuredSectionRef.current!;

      // Each card reveals individually as it enters the viewport, scrub-linked to scroll
      gsap.from(cards, {
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: 0.8,
        },
        y: 80,
        opacity: 0,
        scale: 0.92,
        rotateX: -8,
        stagger: {
          amount: 0.4,
          from: 'start',
          grid: 'auto',
        },
        ease: 'power2.out',
        transformPerspective: 1200,
      });
    }, featuredSectionRef);
    return () => ctx.revert();
  }, [loading]);

  // GSAP: Trending Now — scrub-linked alternating directional reveal
  useEffect(() => {
    if (!trendingRef.current || !trendingSectionRef.current) return;
    const ctx = gsap.context(() => {
      const cards = trendingRef.current!.children;
      const section = trendingSectionRef.current!;

      // Each card slides in from alternating sides with scale, scrub-linked to scroll
      gsap.from(cards, {
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'center 40%',
          scrub: 0.6,
        },
        x: (i) => i % 2 === 0 ? -60 : 60,
        y: 40,
        opacity: 0,
        scale: 0.88,
        rotateY: (i) => i % 2 === 0 ? 8 : -8,
        stagger: {
          amount: 0.5,
          from: 'start',
        },
        ease: 'power2.out',
        transformPerspective: 1200,
      });
    }, trendingSectionRef);
    return () => ctx.revert();
  }, [loading]);

  useEffect(() => {
    fetch('/api/products?featured=true&limit=8')
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.data && d.data.length > 0) {
          setFeaturedProducts(d.data);
          setTrendingProducts(d.data.slice(0, 4));
        } else {
          setFeaturedProducts(MOCK_PRODUCTS.filter(p => p.featured).slice(0, 8));
          setTrendingProducts(MOCK_PRODUCTS.filter(p => p.rating >= 4.5).slice(0, 8));
        }
      })
      .catch(() => {
        setFeaturedProducts(MOCK_PRODUCTS.filter(p => p.featured).slice(0, 8));
        setTrendingProducts(MOCK_PRODUCTS.filter(p => p.rating >= 4.5).slice(0, 8));
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ═══ 3D Hero Section ═══ */}
      <section ref={heroRef} className="relative overflow-hidden min-h-[90vh] bg-gradient-to-br from-luxury-50 via-white to-luxury-100 dark:from-surface-950 dark:via-surface-900 dark:to-surface-950 noise-overlay">
        {/* Animated mesh background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ contain: 'strict' }}>
          <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-primary-500/8 dark:bg-primary-500/5 blur-xl" />
          <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full bg-accent-500/10 dark:bg-accent-500/5 blur-xl" />
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-accent-200/10 dark:bg-accent-500/3 blur-[30px]" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity, willChange: 'transform' }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="relative z-10">
              {/* GSAP Badge entrance */}
              <GSAPReveal y={30} duration={0.8} delay={0.1}>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full liquid-glass text-luxury-700 dark:text-luxury-300 text-xs font-semibold mb-6 tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-accent-500" />
                  New Collection 2026
                </div>
              </GSAPReveal>

              {/* GSAP Text Split Hero Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                <GSAPTextReveal text="Discover" as="span" className="font-display italic font-medium inline-block" delay={0.3} />{' '}
                <GSAPTextReveal text="Premium" as="span" delay={0.6} className="inline-block" />{' '}
                <span className="animated-gradient-text">Shopping</span>
              </h1>

              {/* GSAP Description reveal */}
              <GSAPReveal y={40} duration={1} delay={0.8}>
                <p className="text-lg text-luxury-600 dark:text-luxury-400 mb-8 max-w-lg leading-relaxed">
                  Explore our curated collection of premium products. Where quality meets innovation — delivered to your doorstep.
                </p>
              </GSAPReveal>

              {/* GSAP CTA buttons entrance */}
              <GSAPReveal y={50} duration={1} delay={1}>
                <div className="flex flex-wrap gap-4 mb-10">
                  <GSAPMagnetic strength={0.2}>
                    <GlowButton className="bg-luxury-900 dark:bg-white">
                      <Link href="/shop" className="group inline-flex items-center gap-2.5 px-8 py-4 text-white dark:text-luxury-900 rounded-2xl font-semibold cursor-pointer">
                        <ShoppingBag className="w-4 h-4" />
                        Shop Now
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </GlowButton>
                  </GSAPMagnetic>
                  <Link href="/shop?category=Electronics" className="group inline-flex items-center gap-2.5 px-8 py-4 liquid-glass rounded-2xl font-semibold hover:bg-white/80 dark:hover:bg-white/10 transition-all duration-300 cursor-pointer">
                    Browse Categories
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </GSAPReveal>

              {/* Stats with GSAP counters */}
              <GSAPReveal y={30} duration={1} delay={1.2}>
                <div className="flex gap-8 pt-8 border-t border-luxury-200 dark:border-white/5">
                  {[
                    { value: 10000, suffix: '+', label: 'Products' },
                    { value: 50000, suffix: '+', label: 'Customers' },
                    { value: 99, suffix: '%', label: 'Satisfaction' },
                  ].map((stat) => (
                    <div key={stat.label} className="group cursor-default">
                      <p className="text-2xl sm:text-3xl font-bold font-display group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors duration-300">
                        <GSAPCounter value={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="text-xs text-luxury-500 mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </GSAPReveal>
            </div>

            {/* Right: 3D Floating Product Cards */}
            <div className="hidden lg:block relative h-[500px]">
              <FloatingProductCard product={featuredProducts[0] || MOCK_PRODUCTS[0]} delay={0.2} x="10%" y="5%" />
              <FloatingProductCard product={featuredProducts[1] || MOCK_PRODUCTS[1]} delay={0.5} x="50%" y="15%" />
              <FloatingProductCard product={featuredProducts[2] || MOCK_PRODUCTS[2]} delay={0.8} x="5%" y="55%" />
              <FloatingProductCard product={featuredProducts[3] || MOCK_PRODUCTS[3]} delay={1.1} x="45%" y="60%" />
              {/* Central glow */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-accent-400/20 rounded-full blur-lg" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══ Brand Marquee Strip (GSAP) ═══ */}
      <section className="py-3 bg-luxury-900 dark:bg-luxury-950 border-y border-luxury-800 dark:border-white/5 overflow-hidden">
        <GSAPHorizontalMarquee
          items={BRANDS}
          speed={30}
          separator={<Gem className="w-3 h-3 text-accent-500/60" />}
          className="text-luxury-400 text-xs font-semibold tracking-[0.2em] uppercase"
        />
      </section>

      {/* ═══ Personalized Welcome Banner ═══ */}
      <AnimatePresence>
        {isAuthenticated && user?.name && (
          <motion.section
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
            className="bg-gradient-to-r from-primary-50 via-accent-50 to-primary-50 dark:from-primary-900/20 dark:via-accent-900/10 dark:to-primary-900/20 border-b border-luxury-200/40 dark:border-white/5 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/20 flex-shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-luxury-900 dark:text-luxury-100">
                    Welcome, {user.name}! <HandHeart className="w-4 h-4 inline text-accent-500" />
                  </p>
                  <p className="text-sm text-luxury-500 dark:text-luxury-400">
                    We&apos;re glad to see you. Explore our latest collections.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* ═══ Features Bar (GSAP stagger) ═══ */}
      <section className="border-b border-luxury-200/60 dark:border-white/5 bg-white/80 dark:bg-surface-900/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSAPStagger
            y={40}
            staggerAmount={0.3}
            staggerFrom="start"
            className="grid grid-cols-2 md:grid-cols-4 divide-x divide-luxury-200/60 dark:divide-white/5"
          >
            {[
              { icon: Truck, label: 'Free Shipping', desc: 'On orders over ₹500' },
              { icon: Shield, label: 'Secure Payment', desc: '100% secure checkout' },
              { icon: RotateCcw, label: 'Easy Returns', desc: '30-day return policy' },
              { icon: Headphones, label: '24/7 Support', desc: 'Dedicated support' },
            ].map((feat, i) => (
              <div key={i} className="flex items-center gap-3 py-6 px-4 group cursor-pointer">
                <div className="p-2.5 rounded-xl bg-luxury-100 dark:bg-white/5 group-hover:bg-accent-100 dark:group-hover:bg-accent-500/10 group-hover:scale-110 transition-all duration-300">
                  <feat.icon className="w-5 h-5 text-luxury-700 dark:text-luxury-300 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors duration-300" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-luxury-900 dark:text-luxury-100">{feat.label}</p>
                  <p className="text-xs text-luxury-500 dark:text-luxury-500">{feat.desc}</p>
                </div>
              </div>
            ))}
          </GSAPStagger>
        </div>
      </section>

      {/* ═══ Categories with 3D Tilt (GSAP stagger) ═══ */}
      <section className="py-20 bg-white dark:bg-surface-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-100/30 dark:bg-accent-500/5 rounded-full blur-[25px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSAPReveal y={50}>
            <div className="text-center mb-12">
              <p className="text-accent-600 dark:text-accent-400 text-sm font-semibold tracking-widest uppercase mb-3">Explore</p>
              <GSAPTextReveal text="Shop by Category" as="h2" className="text-3xl sm:text-4xl font-bold font-display mb-3" />
              <p className="text-luxury-500 dark:text-luxury-500 max-w-md mx-auto">Browse our wide range of curated categories</p>
            </div>
          </GSAPReveal>
          <GSAPStagger
            y={60}
            scale={0.85}
            rotateY={15}
            staggerAmount={0.6}
            staggerFrom="start"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {CATEGORIES.map((cat, i) => (
              <TiltCard key={cat} className="rounded-2xl" maxTilt={10}>
                <Link href={`/shop?category=${cat}`} className="group block p-6 liquid-glass rounded-2xl text-center hover:shadow-xl hover:border-accent-300/50 dark:hover:border-accent-500/20 transition-all duration-300 cursor-pointer">
                  <motion.div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${CATEGORY_COLORS[i]} flex items-center justify-center group-hover:scale-110 transition-all duration-300`}
                    whileHover={{ rotate: [0, -5, 5, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="text-3xl">{CATEGORY_ICONS[i]}</span>
                  </motion.div>
                  <p className="font-semibold text-sm text-luxury-800 dark:text-luxury-200 group-hover:text-accent-700 dark:group-hover:text-accent-400 transition-colors">{cat}</p>
                  <p className="text-xs text-luxury-400 dark:text-luxury-500 mt-1">{MOCK_PRODUCTS.filter(p => p.category === cat).length} items</p>
                </Link>
              </TiltCard>
            ))}
          </GSAPStagger>
        </div>
      </section>

      {/* ═══ Flash Deals with Countdown (GSAP Horizontal Scroll) ═══ */}
      <section ref={flashDealsSectionRef} className="py-20 bg-gradient-to-br from-red-950 via-luxury-950 to-luxury-900 dark:from-red-950/30 dark:via-luxury-950 dark:to-luxury-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-48 h-48 bg-red-500/10 rounded-full blur-[20px]" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent-500/10 rounded-full blur-[20px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSAPReveal y={40}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-red-500/20 animate-pulse">
                  <Flame className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">Flash Deals</h2>
                  <p className="text-red-300 text-sm">Scroll to explore — grab before they&apos;re gone!</p>
                </div>
              </div>
              {/* Countdown */}
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-red-400" />
                <span className="text-red-300 text-sm mr-1">Ends in:</span>
                {Object.entries(countdown).map(([key, val]) => (
                  <div key={key} className="flex flex-col items-center">
                    <span className="bg-white/10 backdrop-blur-sm text-white font-bold text-lg px-3 py-1 rounded-lg min-w-[48px] text-center tabular-nums">{String(val).padStart(2, '0')}</span>
                    <span className="text-[10px] text-red-300 mt-0.5 uppercase">{key}</span>
                  </div>
                ))}
              </div>
            </div>
          </GSAPReveal>
          <div
            ref={flashDealsRef}
            className="flex gap-5 will-change-transform"
            style={{ perspective: '1200px', width: 'max-content' }}
          >
            {flashDeals.map((product) => (
              <div key={product._id} className="w-[300px] sm:w-[320px] flex-shrink-0">
                <TiltCard className="rounded-2xl" maxTilt={6}>
                  <SpotlightCard className="rounded-2xl">
                    <ProductCard product={product} />
                  </SpotlightCard>
                </TiltCard>
              </div>
            ))}
          </div>
          <GSAPReveal y={30} delay={0.3}>
            <div className="text-center mt-10">
              <Link href="/shop" className="group inline-flex items-center gap-2 px-6 py-3 bg-red-500/20 hover:bg-red-500/30 text-red-300 hover:text-white rounded-2xl font-semibold transition-all duration-300 cursor-pointer">
                View All Deals
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </GSAPReveal>
        </div>
      </section>

      {/* ═══ Featured Products (GSAP scrub scroll reveal) ═══ */}
      <section ref={featuredSectionRef} className="py-20 bg-luxury-50 dark:bg-surface-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-accent-200/10 dark:bg-accent-500/3 rounded-full blur-[40px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSAPReveal y={50}>
            <div className="flex items-center justify-between mb-10">
              <div>
                <p className="text-accent-600 dark:text-accent-400 text-sm font-semibold tracking-widest uppercase mb-2">Curated Selection</p>
                <GSAPTextReveal text="Featured Products" as="h2" className="text-3xl sm:text-4xl font-bold font-display" />
              </div>
              <Link href="/shop" className="group hidden sm:inline-flex items-center gap-2 text-accent-600 dark:text-accent-400 font-semibold hover:text-accent-700 dark:hover:text-accent-300 transition-colors cursor-pointer">
                View All <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </GSAPReveal>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-luxury-200/60 dark:border-white/5 p-4 space-y-4 bg-white dark:bg-surface-800">
                  <div className="skeleton h-48 w-full rounded-xl" />
                  <div className="skeleton h-4 w-3/4 rounded" />
                  <div className="skeleton h-3 w-1/2 rounded" />
                  <div className="skeleton h-8 w-1/3 rounded-lg" />
                </div>
              ))}
            </div>
          ) : (
            <div
              ref={featuredRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              style={{ perspective: '1000px' }}
            >
              {featuredProducts.map((product) => (
                <TiltCard key={product._id} className="rounded-2xl" maxTilt={5}>
                  <SpotlightCard className="rounded-2xl">
                    <ProductCard product={product} />
                  </SpotlightCard>
                </TiltCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ═══ Trending Now (GSAP scrub alternating reveal) ═══ */}
      <section ref={trendingSectionRef} className="py-20 bg-white dark:bg-surface-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent-100/20 dark:bg-accent-500/3 rounded-full blur-[25px]" />
          <div className="absolute top-0 left-0 w-48 h-48 bg-primary-100/10 dark:bg-primary-500/3 rounded-full blur-[20px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSAPReveal y={50}>
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-accent-100 dark:bg-accent-500/10">
                  <TrendingUp className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                </div>
                <div>
                  <GSAPTextReveal text="Trending Now" as="h2" className="text-3xl sm:text-4xl font-bold font-display" type="words" stagger={0.08} />
                  <p className="text-luxury-500 dark:text-luxury-500 text-sm">Most popular this week</p>
                </div>
              </div>
              <Link href="/shop?sort=-rating" className="group hidden sm:inline-flex items-center gap-2 text-accent-600 dark:text-accent-400 font-semibold hover:text-accent-700 transition-colors cursor-pointer">
                See Trending <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </GSAPReveal>
          <div
            ref={trendingRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            style={{ perspective: '1200px' }}
          >
            {trendingProducts.map((product) => (
              <TiltCard key={product._id} className="rounded-2xl" maxTilt={5}>
                <SpotlightCard className="rounded-2xl">
                  <ProductCard product={product} />
                </SpotlightCard>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ Trust Badges (GSAP stagger from center) ═══ */}
      <section className="py-16 bg-luxury-900 dark:bg-luxury-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-40 h-40 bg-accent-500/10 rounded-full blur-[20px]" />
          <div className="absolute bottom-0 right-1/4 w-40 h-40 bg-primary-500/10 rounded-full blur-[20px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSAPStagger
            y={60}
            scale={0.8}
            staggerAmount={0.5}
            staggerFrom="center"
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Zap, value: 10000, label: 'Products', suffix: '+' },
              { icon: TrendingUp, value: 50000, label: 'Happy Customers', suffix: '+' },
              { icon: Award, value: 99, label: 'Satisfaction Rate', suffix: '%' },
              { icon: ShoppingBag, value: 250000, label: 'Orders Shipped', suffix: '+' },
            ].map((stat) => (
              <div key={stat.label} className="text-center group cursor-default">
                <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-accent-500/10 transition-colors duration-300">
                  <stat.icon className="w-5 h-5 text-accent-400" />
                </div>
                <p className="text-3xl sm:text-4xl font-bold text-white font-display group-hover:text-accent-400 transition-colors">
                  <GSAPCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-luxury-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </GSAPStagger>
        </div>
      </section>

      {/* ═══ Testimonials (GSAP stagger from center) ═══ */}
      <section className="py-20 bg-luxury-50 dark:bg-surface-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GSAPReveal y={50}>
            <div className="text-center mb-12">
              <p className="text-accent-600 dark:text-accent-400 text-sm font-semibold tracking-widest uppercase mb-3">Testimonials</p>
              <GSAPTextReveal text="What Our Customers Say" as="h2" className="text-3xl sm:text-4xl font-bold font-display" type="words" stagger={0.05} />
            </div>
          </GSAPReveal>
          <GSAPStagger
            y={80}
            scale={0.9}
            staggerAmount={0.4}
            staggerFrom="center"
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { name: 'Sarah Johnson', role: 'Verified Buyer', text: 'The quality of products is exceptional. Every purchase has exceeded my expectations. This is my go-to store.' },
              { name: 'Michael Chen', role: 'Regular Customer', text: 'Fast shipping, great customer service, and the product quality is consistently top-notch. Highly recommended!' },
              { name: 'Emily Rodriguez', role: 'Verified Buyer', text: 'I love the variety and the attention to detail. The shopping experience is seamless and enjoyable.' },
            ].map((t) => (
              <TiltCard key={t.name} className="rounded-2xl" maxTilt={5}>
                <SpotlightCard className="rounded-2xl">
                  <div className="p-7 liquid-glass rounded-2xl shadow-sm">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-accent-400 text-accent-400" />
                      ))}
                    </div>
                    <p className="text-luxury-600 dark:text-luxury-400 text-sm leading-relaxed mb-5 italic">&quot;{t.text}&quot;</p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-300 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-luxury-900 dark:text-luxury-100">{t.name}</p>
                        <p className="text-xs text-luxury-500 dark:text-luxury-500">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltCard>
            ))}
          </GSAPStagger>
        </div>
      </section>

      {/* ═══ Newsletter (GSAP reveal with scale) ═══ */}
      <section className="py-20 relative overflow-hidden bg-luxury-900 dark:bg-luxury-950">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-64 h-64 rounded-full bg-accent-500/10 blur-xl" />
          <div className="absolute -bottom-40 -left-40 w-64 h-64 rounded-full bg-primary-500/10 blur-xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <GSAPScaleOnScroll from={0.85} to={1} className="w-full">
            <div className="p-2 rounded-full bg-accent-500/10 w-fit mx-auto mb-6">
              <div className="p-3 rounded-full bg-accent-500/20">
                <Gift className="w-6 h-6 text-accent-400" />
              </div>
            </div>
            <p className="text-accent-400 text-sm font-semibold tracking-widest uppercase mb-3">Newsletter</p>
            <GSAPTextReveal text="Get 10% Off Your First Order" as="h2" className="text-3xl sm:text-4xl font-bold text-white mb-3 font-display" type="words" stagger={0.04} />
            <p className="text-luxury-400 mb-8">Subscribe to get special offers, free giveaways, and exclusive deals.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" className="flex-1 px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-luxury-500 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500/30 backdrop-blur-sm transition-all" />
              <GSAPMagnetic strength={0.15}>
                <GlowButton className="flex-shrink-0">
                  <div className="px-7 py-3.5 bg-accent-500 text-white font-semibold rounded-2xl hover:bg-accent-600 transition-all duration-300 shadow-lg shadow-accent-500/20 cursor-pointer">
                    Subscribe
                  </div>
                </GlowButton>
              </GSAPMagnetic>
            </form>
            <p className="text-luxury-600 text-xs mt-4">No spam. Unsubscribe anytime. By subscribing you agree to our Privacy Policy.</p>
          </GSAPScaleOnScroll>
        </div>
      </section>
    </div>
  );
}
