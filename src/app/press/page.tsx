import SimplePageLayout from '@/components/layout/SimplePageLayout';

export const metadata = { title: 'Press' };

export default function PressPage() {
  return (
    <SimplePageLayout title="Press" subtitle="News, media coverage, and brand resources.">
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold font-display mb-4">In the News</h2>
          <div className="space-y-4">
            {[
              { source: 'TechCrunch India', title: 'EasyBuy Raises Seed Round to Expand Premium E-Commerce', date: 'Mar 2026' },
              { source: 'YourStory', title: 'How EasyBuy is Redefining Online Shopping in India', date: 'Feb 2026' },
              { source: 'Inc. India', title: '10 Startups to Watch: EasyBuy Leads the Premium Commerce Wave', date: 'Jan 2026' },
            ].map((item) => (
              <div key={item.title} className="p-5 rounded-xl border border-luxury-200 dark:border-white/5">
                <p className="text-xs text-accent-600 dark:text-accent-400 font-semibold mb-1">{item.source} • {item.date}</p>
                <h3 className="font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-2xl font-bold font-display mb-4">Brand Assets</h2>
          <p className="text-luxury-600 dark:text-luxury-400 text-sm mb-4">Download our logo, brand guidelines, and product images for press use.</p>
          <p className="text-sm text-luxury-500">For press inquiries, contact <span className="text-accent-600 dark:text-accent-400">press@easybuy.com</span></p>
        </section>
      </div>
    </SimplePageLayout>
  );
}
