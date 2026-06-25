import SimplePageLayout from '@/components/layout/SimplePageLayout';
import { HelpCircle, Package, Truck, CreditCard, User, Search } from 'lucide-react';

export const metadata = { title: 'Help Center' };

const categories = [
  { icon: Search, title: 'Getting Started', desc: 'How to create an account, browse, and place your first order.' },
  { icon: Package, title: 'Orders & Tracking', desc: 'Track your order, modify items, and check delivery status.' },
  { icon: Truck, title: 'Shipping & Delivery', desc: 'Delivery timelines, shipping charges, and pincode availability.' },
  { icon: CreditCard, title: 'Payments', desc: 'Payment methods, failed transactions, and refund timelines.' },
  { icon: User, title: 'Account & Profile', desc: 'Manage your profile, addresses, wishlist, and notifications.' },
  { icon: HelpCircle, title: 'Returns & Refunds', desc: 'Initiate returns, check refund status, and exchange policies.' },
];

export default function HelpPage() {
  return (
    <SimplePageLayout title="Help Center" subtitle="Find answers to common questions or get in touch with our support team.">
      <div className="grid sm:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div key={cat.title} className="p-5 rounded-xl border border-luxury-200 dark:border-white/5 hover:border-accent-500/30 transition-colors cursor-pointer group">
            <cat.icon className="w-6 h-6 text-accent-500 mb-3" />
            <h3 className="font-semibold mb-1 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">{cat.title}</h3>
            <p className="text-sm text-luxury-500">{cat.desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 p-5 rounded-xl bg-accent-500/5 border border-accent-500/10 text-center">
        <p className="text-sm text-luxury-600 dark:text-luxury-400">Still need help? <span className="text-accent-600 dark:text-accent-400 font-medium cursor-pointer">Contact our support team</span></p>
      </div>
    </SimplePageLayout>
  );
}
