'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, User, Sun, Moon, LogOut, LayoutDashboard, MapPin, ChevronDown, Truck, Phone } from 'lucide-react';
import { useState, useRef, useEffect, useMemo } from 'react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useUIStore } from '@/stores/uiStore';
import { useAuthStore } from '@/stores/authStore';
import { APP_NAME } from '@/lib/constants';
import { MOCK_PRODUCTS } from '@/lib/mock-products';
import gsap from 'gsap';

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const [location, setLocation] = useState('Bangalore, 560049');
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const { theme, toggleTheme } = useUIStore();
  const { user, isAuthenticated, logout } = useAuthStore();

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return MOCK_PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  // ─── Creative scroll animations ───
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  // GSAP refs
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Mark as mounted to prevent hydration mismatch from persisted stores
  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll direction: hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = lastScrollY.current;
    if (latest > prev && latest > 100) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    lastScrollY.current = latest;
  });

  // Spring-smoothed scroll progress for the gradient bar
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 30, restDelta: 0.001 });

  // Glassmorphism intensity — smoothly linked to scroll position
  const scrolled = useTransform(scrollY, (v) => v > 30);
  const glassOpacity = useTransform(scrollY, [0, 120], [0, 0.85]);
  const shadowOpacity = useTransform(scrollY, [0, 200], [0, 0.15]);
  const logoScale = useTransform(scrollY, [0, 100], [1, 0.92]);
  const logoGlow = useTransform(scrollY, [0, 150], [0.3, 0]);

  // GSAP: Enhanced header entrance animation
  useEffect(() => {
    if (!headerRef.current) return;
    const ctx = gsap.context(() => {
      // Stagger header elements on load
      gsap.from(headerRef.current!.querySelectorAll('[data-gsap-header]'), {
        y: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
      });
    }, headerRef);
    return () => ctx.revert();
  }, []);

  // GSAP: Smooth scroll progress bar with enhanced easing
  useEffect(() => {
    if (!progressRef.current) return;
    const unsubscribe = smoothProgress.on('change', (v) => {
      if (progressRef.current) {
        gsap.to(progressRef.current, {
          scaleX: v,
          duration: 0.3,
          ease: 'power2.out',
          overwrite: true,
        });
      }
    });
    return () => unsubscribe();
  }, [smoothProgress]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
  ];

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    logout();
  }

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === '/' && !searchOpen && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [searchOpen]);

  return (
    <>
      {/* ─── Delivery Location Bar ─── */}
      <div className="bg-luxury-900 dark:bg-luxury-950 text-luxury-300 text-xs border-b border-luxury-800 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-9">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowLocationPicker(!showLocationPicker)}
              className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer group"
            >
              <MapPin className="w-3.5 h-3.5 text-accent-400" />
              <span className="hidden sm:inline">Deliver to</span>
              <span className="font-semibold text-white">{location}</span>
              <ChevronDown className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
            </button>
            {showLocationPicker && (
              <div className="absolute top-9 left-4 sm:left-auto z-50 bg-white dark:bg-surface-800 rounded-xl shadow-2xl border border-luxury-200 dark:border-white/10 p-4 w-72">
                <p className="font-semibold text-sm mb-2 text-luxury-900 dark:text-luxury-100">Choose your location</p>
                <div className="space-y-1">
                  {['Bangalore, 560049', 'Mumbai, 400001', 'Delhi, 110001', 'Chennai, 600001', 'Hyderabad, 500001'].map((loc) => (
                    <button
                      key={loc}
                      onClick={() => { setLocation(loc); setShowLocationPicker(false); }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                        location === loc ? 'bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400 font-medium' : 'text-luxury-600 dark:text-luxury-400 hover:bg-luxury-50 dark:hover:bg-white/5'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5 inline mr-2" />{loc}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span className="flex items-center gap-1.5"><Truck className="w-3.5 h-3.5 text-accent-400" /> Free shipping over ₹500</span>
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-accent-400" /> 24/7 Support</span>
          </div>
        </div>
      </div>
      <motion.header
        ref={headerRef}
        className="sticky top-0 z-40"
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}
      >
        {/* Glassmorphism background layer — opacity linked to scroll */}
        <motion.div
          className="absolute inset-0 glass border-b border-luxury-200/40 dark:border-white/5"
          style={{ opacity: glassOpacity }}
        />
        {/* Shadow layer — intensity linked to scroll */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            opacity: shadowOpacity,
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 font-bold text-xl group" data-gsap-header>
              <motion.div
                className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-shadow cursor-pointer"
                style={{ scale: logoScale }}
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                <AnimatePresence mode="wait">
                  {isAuthenticated && user?.name ? (
                    <motion.span
                      key="initial"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-white font-bold text-lg leading-none"
                    >
                      {user.name.charAt(0).toUpperCase()}
                    </motion.span>
                  ) : (
                    <motion.span
                      key="icon"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ShoppingBag className="w-4 h-4 text-white" />
                    </motion.span>
                  )}
                </AnimatePresence>
                <motion.div
                  className="absolute inset-0 rounded-xl bg-accent-400/30"
                  style={{ opacity: logoGlow }}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <span className="hidden sm:inline tracking-tight text-lg">
                {APP_NAME}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  data-gsap-header
                  className={`text-sm font-medium transition-colors relative cursor-pointer ${
                    pathname === link.href
                      ? 'text-accent-600 dark:text-accent-400'
                      : 'text-luxury-600 dark:text-luxury-400 hover:text-luxury-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-400 to-accent-600 rounded-full"
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1.5">
              {/* Search */}
              <motion.button
                data-gsap-header
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSearchOpen(true)}
                className="p-2 rounded-xl hover:bg-luxury-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-5 h-5 text-luxury-600 dark:text-luxury-300" />
              </motion.button>

              {/* Theme toggle */}
              <motion.button
                data-gsap-header
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95, rotate: 180 }}
                onClick={toggleTheme}
                className="p-2 rounded-xl hover:bg-luxury-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={theme}
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    {theme === 'dark' ? <Sun className="w-5 h-5 text-luxury-300" /> : <Moon className="w-5 h-5 text-luxury-600" />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>

              {/* Wishlist */}
              <motion.div data-gsap-header whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/wishlist" className="p-2 rounded-xl hover:bg-luxury-100 dark:hover:bg-white/5 transition-colors relative block cursor-pointer" aria-label="Wishlist">
                  <Heart className="w-5 h-5 text-luxury-600 dark:text-luxury-300" />
                  <AnimatePresence>
                    {mounted && wishlistCount > 0 && (
                      <motion.span
                        suppressHydrationWarning
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-red-500/30"
                      >
                        {wishlistCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              </motion.div>

              {/* Cart */}
              <motion.button
                data-gsap-header
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={openCart}
                className="p-2 rounded-xl hover:bg-luxury-100 dark:hover:bg-white/5 transition-colors relative cursor-pointer"
                aria-label="Cart"
              >
                <ShoppingBag className="w-5 h-5 text-luxury-600 dark:text-luxury-300" />
                <AnimatePresence>
                  {mounted && totalItems > 0 && (
                    <motion.span
                      suppressHydrationWarning
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-accent-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-lg shadow-accent-500/30 px-1"
                    >
                      {totalItems}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* User Menu */}
              {isAuthenticated ? (
                <div className="relative group" data-gsap-header>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 rounded-xl hover:bg-luxury-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    aria-label="User menu"
                  >
                    <User className="w-5 h-5 text-luxury-600 dark:text-luxury-300" />
                  </motion.button>
                  <div className="absolute right-0 mt-2 w-52 liquid-glass rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 py-1.5 backdrop-blur-xl">
                    <div className="px-4 py-2.5 border-b border-luxury-200/40 dark:border-white/5">
                      <p className="text-sm font-medium truncate">{user?.name}</p>
                      <p className="text-xs text-luxury-500 truncate">{user?.email}</p>
                    </div>
                    <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-luxury-100/60 dark:hover:bg-white/5 transition-colors cursor-pointer">
                      <LayoutDashboard className="w-4 h-4" /> Dashboard
                    </Link>
                    {user?.role === 'admin' && (
                      <Link href="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-luxury-100/60 dark:hover:bg-white/5 transition-colors cursor-pointer">
                        <LayoutDashboard className="w-4 h-4" /> Admin Panel
                      </Link>
                    )}
                    <div className="border-t border-luxury-200/40 dark:border-white/5 mt-1 pt-1">
                      <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors w-full text-left cursor-pointer">
                        <LogOut className="w-4 h-4" /> Logout
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <motion.div data-gsap-header whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link href="/login" className="hidden sm:inline-flex px-5 py-2 text-sm font-semibold bg-luxury-900 dark:bg-white text-white dark:text-luxury-900 rounded-xl hover:bg-luxury-800 dark:hover:bg-luxury-100 transition-all shadow-lg shadow-luxury-900/10 dark:shadow-white/5 cursor-pointer">
                    Sign In
                  </Link>
                </motion.div>
              )}

              {/* Mobile menu button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl hover:bg-luxury-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Menu"
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={mobileMenuOpen ? 'close' : 'menu'}
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>

        {/* ─── GSAP-Enhanced Scroll Progress Bar ─── */}
        <div
          ref={progressRef}
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-accent-400 via-accent-500 to-primary-500 origin-left"
          style={{ width: '100%', transform: 'scaleX(0)' }}
        />

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
              className="md:hidden border-t border-luxury-200/40 dark:border-white/5 overflow-hidden"
            >
              <nav className="px-4 py-4 space-y-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                        pathname === link.href
                          ? 'bg-accent-50 dark:bg-accent-500/10 text-accent-600 dark:text-accent-400'
                          : 'text-luxury-600 dark:text-luxury-400 hover:bg-luxury-100 dark:hover:bg-white/5'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                {!isAuthenticated && (
                  <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
                    <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="block px-4 py-2.5 rounded-xl text-sm font-semibold bg-luxury-900 text-white text-center cursor-pointer">
                      Sign In
                    </Link>
                  </motion.div>
                )}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ─── Animated Search Overlay ─── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh]"
          >
            <motion.div
              className="absolute inset-0 bg-luxury-950/60 dark:bg-black/70 backdrop-blur-md"
              onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
            />
            <motion.div
              initial={{ y: -40, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.33, 1, 0.68, 1] }}
              className="relative w-full max-w-xl mx-4"
            >
              <div className="liquid-glass rounded-3xl shadow-2xl overflow-hidden">
                <div className="flex items-center gap-3 px-6 py-5">
                  <Search className="w-5 h-5 text-accent-500 flex-shrink-0" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products, categories..."
                    className="flex-1 bg-transparent text-lg outline-none text-luxury-900 dark:text-luxury-100 placeholder:text-luxury-400"
                    onKeyDown={(e) => e.key === 'Escape' && (setSearchOpen(false), setSearchQuery(''))}
                  />
                  <kbd className="hidden sm:inline-flex px-2 py-1 text-xs text-luxury-500 bg-luxury-100 dark:bg-white/10 rounded-lg font-mono">ESC</kbd>
                </div>
                {/* Live search results */}
                {searchQuery.trim() && searchResults.length > 0 && (
                  <div className="border-t border-luxury-200/40 dark:border-white/5 max-h-80 overflow-y-auto">
                    {searchResults.map((product) => (
                      <Link
                        key={product._id}
                        href={`/product/${product._id}`}
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                        className="flex items-center gap-4 px-6 py-3 hover:bg-luxury-50 dark:hover:bg-white/5 transition-colors cursor-pointer group"
                      >
                        <div className="w-12 h-12 rounded-xl overflow-hidden bg-luxury-100 dark:bg-surface-700 flex-shrink-0">
                          {product.images?.[0] ? (
                            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingBag className="w-5 h-5 text-luxury-300" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate text-luxury-900 dark:text-luxury-100 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">{product.name}</p>
                          <p className="text-xs text-luxury-500">{product.category}</p>
                        </div>
                        <span className="text-sm font-bold text-accent-600 dark:text-accent-400">₹{product.price.toFixed(2)}</span>
                      </Link>
                    ))}
                    <Link
                      href={`/shop?search=${encodeURIComponent(searchQuery)}`}
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      className="flex items-center justify-center gap-2 px-6 py-3 border-t border-luxury-200/40 dark:border-white/5 text-sm font-medium text-accent-600 dark:text-accent-400 hover:bg-accent-50 dark:hover:bg-accent-500/10 transition-colors cursor-pointer"
                    >
                      View all results for &quot;{searchQuery}&quot; →
                    </Link>
                  </div>
                )}
                {searchQuery.trim() && searchResults.length === 0 && (
                  <div className="border-t border-luxury-200/40 dark:border-white/5 px-6 py-8 text-center">
                    <p className="text-luxury-500 text-sm">No products found for &quot;{searchQuery}&quot;</p>
                    <Link
                      href={`/shop?search=${encodeURIComponent(searchQuery)}`}
                      onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                      className="text-sm text-accent-600 dark:text-accent-400 font-medium mt-2 inline-block hover:underline cursor-pointer"
                    >
                      Search anyway →
                    </Link>
                  </div>
                )}
                {!searchQuery.trim() && (
                  <div className="px-6 py-3 border-t border-luxury-200/40 dark:border-white/5">
                    <p className="text-xs text-luxury-500">
                      Press <kbd className="px-1.5 py-0.5 bg-luxury-100 dark:bg-white/10 rounded text-[10px] font-mono">/</kbd> to open search anytime • Start typing to see results
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
