'use client';

import SimplePageLayout from '@/components/layout/SimplePageLayout';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_PHONE, CONTACT_EMAIL } from '@/lib/constants';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <SimplePageLayout title="Contact Us" subtitle="We'd love to hear from you.">
      <div className="space-y-10">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: Mail, label: 'Email', value: CONTACT_EMAIL },
            { icon: Phone, label: 'Phone', value: CONTACT_PHONE },
            { icon: MapPin, label: 'Office', value: 'Bangalore, 560049' },
          ].map((c) => (
            <div key={c.label} className="p-4 rounded-xl border border-luxury-200 dark:border-white/5 text-center">
              <c.icon className="w-5 h-5 text-accent-500 mx-auto mb-2" />
              <p className="text-xs text-luxury-500 mb-1">{c.label}</p>
              <p className="text-sm font-medium">{c.value}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input type="text" required className="w-full px-4 py-2.5 rounded-xl border border-luxury-200 dark:border-white/10 bg-white dark:bg-surface-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input type="email" required className="w-full px-4 py-2.5 rounded-xl border border-luxury-200 dark:border-white/10 bg-white dark:bg-surface-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Subject</label>
            <input type="text" required className="w-full px-4 py-2.5 rounded-xl border border-luxury-200 dark:border-white/10 bg-white dark:bg-surface-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500" placeholder="How can we help?" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea required rows={5} className="w-full px-4 py-2.5 rounded-xl border border-luxury-200 dark:border-white/10 bg-white dark:bg-surface-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 resize-none" placeholder="Tell us more..." />
          </div>
          <button type="submit" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-luxury-900 dark:bg-accent-500 text-white dark:text-luxury-900 font-semibold text-sm hover:opacity-90 transition-opacity cursor-pointer">
            <Send className="w-4 h-4" /> Send Message
          </button>
          {sent && <p className="text-sm text-green-600 dark:text-green-400 font-medium">Message sent! We will get back to you within 24 hours.</p>}
        </form>
      </div>
    </SimplePageLayout>
  );
}
