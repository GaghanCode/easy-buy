'use client';

import { motion } from 'framer-motion';

/* ─── Hero Shopping Illustration ─── */
export function HeroIllustration() {
  return (
    <svg viewBox="0 0 500 400" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Animated background orbs */}
      <motion.circle cx="250" cy="200" r="160" className="fill-primary-100 dark:fill-primary-900/30"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ duration: 0.8, type: 'spring' }} />
      <motion.circle cx="250" cy="200" r="160" className="fill-none stroke-accent-400/20 dark:stroke-accent-500/10"
        strokeWidth="1" strokeDasharray="8 4"
        animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '250px 200px' }} />

      {/* Shopping bag */}
      <motion.g initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
        <motion.path d="M180 160h140l-15 160H195L180 160z" className="fill-luxury-900 dark:fill-luxury-100"
          animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.path d="M215 160v-25a35 35 0 0170 0v25" stroke="white" strokeWidth="4" fill="none" className="dark:stroke-luxury-900"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 1 }} />
        {/* Gold stars */}
        <motion.path d="M230 220l5-15 5 15-15-10h20l-15 10z" className="fill-accent-400"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }} />
        <motion.path d="M265 200l3-10 3 10-10-7h14l-10 7z" className="fill-accent-300"
          animate={{ scale: [1, 1.3, 1], rotate: [0, -10, 0] }} transition={{ duration: 2.5, repeat: Infinity }} />
      </motion.g>

      {/* Floating luxury elements */}
      <motion.circle cx="130" cy="120" r="8" className="fill-accent-400"
        animate={{ y: [0, -15, 0], x: [0, 5, 0] }} transition={{ duration: 4, repeat: Infinity }} />
      <motion.circle cx="380" cy="140" r="6" className="fill-primary-400"
        animate={{ y: [0, -10, 0], x: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity }} />
      <motion.rect x="360" y="250" width="12" height="12" rx="2" className="fill-accent-300"
        animate={{ rotate: [0, 90, 180, 270, 360], y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity }} />
      <motion.path d="M120 270l8-8 8 8-8 8z" className="fill-accent-500/60"
        animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }} transition={{ duration: 5, repeat: Infinity }} />

      {/* Orbiting particles */}
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.circle key={i} cx="250" cy="200" r="3" className="fill-accent-400/40"
          animate={{ cx: [250 + Math.cos(i * 1.26) * 140, 250 + Math.cos(i * 1.26 + Math.PI) * 140, 250 + Math.cos(i * 1.26) * 140], cy: [200 + Math.sin(i * 1.26) * 100, 200 + Math.sin(i * 1.26 + Math.PI) * 100, 200 + Math.sin(i * 1.26) * 100] }}
          transition={{ duration: 8 + i * 2, repeat: Infinity, ease: 'linear' }} />
      ))}

      {/* Price tag */}
      <motion.g initial={{ x: -30, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.5 }}>
        <motion.g animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }} transition={{ duration: 4, repeat: Infinity }}>
          <rect x="320" y="80" width="60" height="35" rx="8" className="fill-white dark:fill-luxury-800 shadow-lg" />
          <text x="350" y="102" textAnchor="middle" className="fill-accent-600 dark:fill-accent-400 text-xs font-bold">₹2499</text>
        </motion.g>
      </motion.g>

      {/* Heart */}
      <motion.path d="M140 180c-5-15 15-25 25-10 10-15 30-5 25 10-5 20-25 30-25 30s-20-10-25-30z" className="fill-red-400"
        initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ delay: 1, duration: 0.5 }} />

      {/* Pulsing rings */}
      {[0, 1, 2].map((i) => (
        <motion.circle key={`ring-${i}`} cx="250" cy="200" r={120 + i * 30} className="stroke-accent-400/10" fill="none" strokeWidth="0.5"
          animate={{ r: [120 + i * 30, 130 + i * 30, 120 + i * 30], opacity: [0.3, 0.1, 0.3] }}
          transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }} />
      ))}
    </svg>
  );
}

/* ─── Animated Cart Icon ─── */
export function AnimatedCartIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`w-16 h-16 ${className}`} fill="none">
      <motion.path d="M8 8h6l8 32h28l6-20H22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5 }} />
      <motion.circle cx="26" cy="50" r="4" fill="currentColor"
        animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '26px 50px' }} />
      <motion.circle cx="44" cy="50" r="4" fill="currentColor"
        animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '44px 50px' }} />
      <motion.path d="M30 20l4-8 4 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
        animate={{ y: [0, -3, 0] }} transition={{ duration: 1.5, repeat: Infinity }} />
    </svg>
  );
}

/* ─── Package Delivery Icon ─── */
export function PackageIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={`w-16 h-16 ${className}`} fill="none">
      <motion.rect x="12" y="20" width="40" height="32" rx="4" stroke="currentColor" strokeWidth="2.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2 }} />
      <motion.path d="M12 32h40" stroke="currentColor" strokeWidth="2.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.8 }} />
      <motion.path d="M32 20v12" stroke="currentColor" strokeWidth="2.5"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.5 }} />
      <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 2, repeat: Infinity }}>
        <motion.path d="M24 8l8-4 8 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1, duration: 0.5 }} />
      </motion.g>
    </svg>
  );
}

/* ─── Success Checkmark ─── */
export function SuccessCheckmark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" className={`w-20 h-20 ${className}`} fill="none">
      <motion.circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="3" className="text-emerald-500"
        initial={{ pathLength: 0, scale: 0.8 }} animate={{ pathLength: 1, scale: 1 }} transition={{ duration: 0.6 }} />
      <motion.circle cx="40" cy="40" r="36" className="fill-emerald-500/10"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, duration: 0.4 }} />
      <motion.path d="M24 42l10 10 22-24" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.5 }} />
      <motion.circle cx="40" cy="40" r="36" stroke="currentColor" strokeWidth="1" className="text-emerald-300"
        initial={{ scale: 1, opacity: 1 }} animate={{ scale: [1, 1.3, 1.5], opacity: [0.5, 0.2, 0] }} transition={{ delay: 0.6, duration: 1, repeat: Infinity, repeatDelay: 2 }} />
    </svg>
  );
}

/* ─── Empty Cart Illustration ─── */
export function EmptyCartIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48" fill="none">
      <motion.circle cx="100" cy="100" r="80" className="fill-gray-100 dark:fill-gray-800"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} />
      <motion.g animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity }}>
        <path d="M60 70h10l15 60h50l12-35H85" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-gray-400" />
        <circle cx="90" cy="145" r="6" className="fill-gray-300 dark:fill-gray-600" />
        <circle cx="125" cy="145" r="6" className="fill-gray-300 dark:fill-gray-600" />
        <motion.path d="M85 90h30M85 105h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-gray-300"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 0.8 }} />
      </motion.g>
    </svg>
  );
}

/* ─── Empty Orders Illustration ─── */
export function EmptyOrdersIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48" fill="none">
      <motion.circle cx="100" cy="100" r="80" className="fill-gray-100 dark:fill-gray-800"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} />
      <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 3, repeat: Infinity }}>
        <rect x="65" y="60" width="70" height="90" rx="8" stroke="currentColor" strokeWidth="2.5" className="text-gray-400" />
        <motion.path d="M80 85h40M80 100h30M80 115h35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-gray-300"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.5, duration: 1 }} />
        <motion.circle cx="145" cy="70" r="15" className="fill-primary-100 dark:fill-primary-900/50"
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} />
        <text x="145" y="75" textAnchor="middle" className="fill-primary-600 dark:fill-primary-400 text-xs font-bold">0</text>
      </motion.g>
    </svg>
  );
}

/* ─── Analytics Illustration ─── */
export function AnalyticsIllustration() {
  const bars = [40, 65, 50, 80, 55, 90, 70];
  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48" fill="none">
      <motion.circle cx="100" cy="100" r="80" className="fill-gray-100 dark:fill-gray-800"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} />
      {bars.map((h, i) => (
        <motion.rect key={i} x={45 + i * 18} y={150 - h} width="10" height={h} rx="3"
          className="fill-primary-500 dark:fill-primary-400" style={{ opacity: 0.6 + i * 0.05 }}
          initial={{ height: 0, y: 150 }} animate={{ height: h, y: 150 - h }}
          transition={{ delay: i * 0.1, duration: 0.5, type: 'spring' }} />
      ))}
      <motion.path d="M50 110 L68 85 L86 95 L104 60 L122 75 L140 45 L158 55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-accent-500"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 1.5 }} />
    </svg>
  );
}

/* ─── Inventory Illustration ─── */
export function InventoryIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-48 h-48" fill="none">
      <motion.circle cx="100" cy="100" r="80" className="fill-gray-100 dark:fill-gray-800"
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }} />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <motion.rect key={`${row}-${col}`} x={55 + col * 35} y={55 + row * 35} width="28" height="28" rx="4"
            className="fill-primary-500/20 dark:fill-primary-400/20 stroke-primary-500 dark:stroke-primary-400"
            strokeWidth="1.5"
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ delay: (row * 3 + col) * 0.08, type: 'spring' }} />
        ))
      )}
      <motion.path d="M85 100l10 10 20-20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.8, duration: 0.5 }} />
    </svg>
  );
}
