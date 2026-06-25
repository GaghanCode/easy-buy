import SimplePageLayout from '@/components/layout/SimplePageLayout';
import { RotateCcw, Clock, CreditCard, CheckCircle } from 'lucide-react';

export const metadata = { title: 'Returns & Refunds' };

export default function ReturnsPage() {
  return (
    <SimplePageLayout title="Returns & Refunds" subtitle="Easy returns and hassle-free refunds.">
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><RotateCcw className="w-5 h-5 text-accent-500" /> Return Policy</h2>
          <p className="text-luxury-600 dark:text-luxury-400 text-sm leading-relaxed">
            You can return most items within 30 days of delivery for a full refund. Products must be unused, in original packaging, and with all tags intact. Some categories like innerwear and personalized items are non-returnable for hygiene reasons.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-accent-500" /> How to Return</h2>
          <ol className="space-y-3 text-sm text-luxury-600 dark:text-luxury-400">
            <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">1</span> Go to My Orders in your account dashboard</li>
            <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">2</span> Select the item and click &quot;Return&quot;</li>
            <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">3</span> Choose a reason and schedule a pickup</li>
            <li className="flex gap-3"><span className="w-6 h-6 rounded-full bg-accent-500/10 text-accent-600 dark:text-accent-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">4</span> Our courier picks up the item within 2-3 days</li>
          </ol>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5 text-accent-500" /> Refund Timeline</h2>
          <p className="text-luxury-600 dark:text-luxury-400 text-sm leading-relaxed">
            Once we receive and inspect the returned item, your refund is processed within 5-7 business days. Refunds go back to the original payment method. For COD orders, refund is credited to your EasyBuy wallet or bank account.
          </p>
        </section>

        <section className="p-5 rounded-xl bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800/20">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-800 dark:text-green-300 text-sm">EasyBuy Promise</p>
              <p className="text-sm text-green-700 dark:text-green-400/80">If you receive a damaged or wrong item, we will replace or refund it immediately — no questions asked.</p>
            </div>
          </div>
        </section>
      </div>
    </SimplePageLayout>
  );
}
