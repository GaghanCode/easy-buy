'use client';

import Link from 'next/link';
import { ShoppingBag, Globe, MessageCircle, AtSign, ArrowUpRight, Phone, Mail } from 'lucide-react';
import { APP_NAME, CONTACT_PHONE, CONTACT_EMAIL } from '@/lib/constants';
import { GSAPReveal, GSAPMagnetic } from '@/components/animations/GSAPAnimations';
import { motion } from 'framer-motion';

export default function Footer() {
  const footerSections = [
    {
      title: 'Shop',
      links: [
        { label: 'All Products', href: '/shop' },
        { label: 'Electronics', href: '/shop?category=Electronics' },
        { label: 'Clothing', href: '/shop?category=Clothing' },
        { label: 'Accessories', href: '/shop?category=Accessories' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Careers', href: '/careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Press', href: '/press' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '/help' },
        { label: 'Shipping', href: '/shipping' },
        { label: 'Returns', href: '/returns' },
        { label: 'Contact', href: '/contact' },
      ],
    },
  ];

  return (
    <footer className="bg-luxury-100 dark:bg-surface-900 border-t border-luxury-200/60 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <GSAPReveal y={40}>
              <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4 group">
                <motion.div
                  className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20"
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                >
                  <ShoppingBag className="w-4 h-4 text-white" />
                </motion.div>
                {APP_NAME}
              </Link>
              <p className="text-sm text-luxury-500 dark:text-luxury-500 mb-5 leading-relaxed">Premium e-commerce platform for modern shopping experiences.</p>
              <div className="space-y-2 mb-5">
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-luxury-600 dark:text-luxury-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  <Phone className="w-3.5 h-3.5 text-accent-500" /> {CONTACT_PHONE}
                </a>
                <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 text-sm text-luxury-600 dark:text-luxury-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  <Mail className="w-3.5 h-3.5 text-accent-500" /> {CONTACT_EMAIL}
                </a>
              </div>
              <div className="flex items-center gap-3">
                {[
                  { icon: MessageCircle, label: 'Twitter' },
                  { icon: AtSign, label: 'Instagram' },
                  { icon: Globe, label: 'Website' },
                ].map((social) => (
                  <GSAPMagnetic key={social.label} strength={0.3}>
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.1, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2.5 rounded-xl bg-luxury-200/60 dark:bg-white/5 hover:bg-accent-100 dark:hover:bg-accent-500/10 hover:text-accent-600 dark:hover:text-accent-400 transition-colors cursor-pointer inline-block"
                      aria-label={social.label}
                    >
                      <social.icon className="w-4 h-4 text-luxury-600 dark:text-luxury-400" />
                    </motion.a>
                  </GSAPMagnetic>
                ))}
              </div>
            </GSAPReveal>
          </div>

          {/* Link Sections */}
          {footerSections.map((section, sIdx) => (
            <GSAPReveal key={section.title} y={40} delay={sIdx * 0.1}>
              <h3 className="font-semibold text-sm mb-4 text-luxury-900 dark:text-luxury-100">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group text-sm text-luxury-500 dark:text-luxury-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </GSAPReveal>
          ))}
        </div>

        <GSAPReveal y={30} delay={0.2}>
          <div className="mt-14 pt-8 border-t border-luxury-200/60 dark:border-white/5 flex flex-col items-center gap-4">
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-luxury-500 dark:text-luxury-500">&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
              <div className="flex items-center gap-6">
                <Link href="/privacy" className="text-sm text-luxury-500 dark:text-luxury-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors cursor-pointer">Privacy</Link>
                <Link href="/terms" className="text-sm text-luxury-500 dark:text-luxury-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors cursor-pointer">Terms</Link>
                <Link href="/cookies" className="text-sm text-luxury-500 dark:text-luxury-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors cursor-pointer">Cookies</Link>
              </div>
            </div>
            <p className="text-sm text-luxury-400 dark:text-luxury-600 font-medium">
              Done by <span className="text-accent-600 dark:text-accent-400 font-semibold">Gaghan</span>
            </p>
          </div>
        </GSAPReveal>
      </div>
    </footer>
  );
}
