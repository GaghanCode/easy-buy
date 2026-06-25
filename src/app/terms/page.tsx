import SimplePageLayout from '@/components/layout/SimplePageLayout';

export const metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <SimplePageLayout title="Terms of Service" subtitle="Last updated: June 2026">
      <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-luxury-600 dark:text-luxury-400">
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">1. Acceptance of Terms</h2>
          <p>By accessing or using EasyBuy, you agree to be bound by these Terms of Service. If you do not agree, please do not use our platform.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">2. Account Responsibility</h2>
          <p>You are responsible for maintaining the confidentiality of your account credentials. All activities under your account are your responsibility. Notify us immediately of any unauthorized access.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">3. Orders and Pricing</h2>
          <p>All prices are in Indian Rupees (INR) and include applicable taxes unless stated otherwise. We reserve the right to cancel orders due to pricing errors, stock unavailability, or suspected fraud.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">4. Intellectual Property</h2>
          <p>All content on EasyBuy including text, images, logos, and design is owned by EasyBuy and protected by copyright. You may not reproduce or distribute our content without written permission.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">5. Limitation of Liability</h2>
          <p>EasyBuy is not liable for indirect, incidental, or consequential damages arising from the use of our platform. Our total liability is limited to the amount paid for the specific order in question.</p>
        </section>
        <p className="text-sm text-luxury-500">For legal inquiries, contact <span className="text-accent-600 dark:text-accent-400">legal@easybuy.com</span></p>
      </div>
    </SimplePageLayout>
  );
}
