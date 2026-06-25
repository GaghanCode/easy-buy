import SimplePageLayout from '@/components/layout/SimplePageLayout';

export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <SimplePageLayout title="Privacy Policy" subtitle="Last updated: June 2026">
      <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-luxury-600 dark:text-luxury-400">
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">1. Information We Collect</h2>
          <p>We collect information you provide directly: name, email, phone number, shipping address, and payment details when you create an account or make a purchase. We also automatically collect usage data including browser type, device information, and pages visited.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">2. How We Use Your Information</h2>
          <p>We use your information to process orders, deliver products, provide customer support, send order updates, improve our services, and personalize your shopping experience. We never sell your personal data to third parties.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">3. Data Security</h2>
          <p>We use industry-standard encryption (SSL/TLS) to protect your data in transit and at rest. Payment processing is handled by Stripe, a PCI-DSS compliant payment processor. We do not store your full credit card details on our servers.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">4. Cookies</h2>
          <p>We use cookies and similar technologies to maintain your session, remember preferences, and analyze site usage. You can manage cookie preferences through your browser settings.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">5. Your Rights</h2>
          <p>You have the right to access, update, or delete your personal data at any time from your account settings. To request data deletion, contact us at privacy@easybuy.com.</p>
        </section>
        <p className="text-sm text-luxury-500">For privacy-related inquiries, contact <span className="text-accent-600 dark:text-accent-400">privacy@easybuy.com</span></p>
      </div>
    </SimplePageLayout>
  );
}
