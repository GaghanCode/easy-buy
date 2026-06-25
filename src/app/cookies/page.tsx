import SimplePageLayout from '@/components/layout/SimplePageLayout';

export const metadata = { title: 'Cookie Policy' };

export default function CookiesPage() {
  return (
    <SimplePageLayout title="Cookie Policy" subtitle="How we use cookies on EasyBuy.">
      <div className="prose prose-sm dark:prose-invert max-w-none space-y-6 text-luxury-600 dark:text-luxury-400">
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">What Are Cookies</h2>
          <p>Cookies are small text files stored on your device when you visit our website. They help us remember your preferences, maintain your session, and understand how you use our site.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">Essential Cookies</h2>
          <p>These are required for the site to function: session management, cart persistence, authentication tokens, and security features. These cannot be disabled.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">Analytics Cookies</h2>
          <p>We use analytics cookies to understand which pages are popular, how users navigate, and where users encounter issues. This data helps us improve the platform.</p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-luxury-900 dark:text-luxury-100">Managing Cookies</h2>
          <p>You can control cookies through your browser settings. Note that disabling essential cookies may affect site functionality. Most browsers allow you to view, manage, delete, and block cookies.</p>
        </section>
        <p className="text-sm text-luxury-500">Questions about cookies? Contact <span className="text-accent-600 dark:text-accent-400">privacy@easybuy.com</span></p>
      </div>
    </SimplePageLayout>
  );
}
