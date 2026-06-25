import SimplePageLayout from '@/components/layout/SimplePageLayout';
import { Truck, Clock, MapPin, Package } from 'lucide-react';

export const metadata = { title: 'Shipping Information' };

export default function ShippingPage() {
  return (
    <SimplePageLayout title="Shipping Information" subtitle="Everything you need to know about delivery and shipping.">
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Truck className="w-5 h-5 text-accent-500" /> Shipping Policy</h2>
          <p className="text-luxury-600 dark:text-luxury-400 text-sm leading-relaxed">
            EasyBuy ships across India. Standard delivery takes 5-7 business days. Express delivery (1-3 business days) is available for select pincodes including Bangalore, Mumbai, Delhi, and Hyderabad.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-accent-500" /> Delivery Timelines</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-luxury-200 dark:border-white/5">
                <th className="text-left py-3 font-semibold">Shipping Method</th>
                <th className="text-left py-3 font-semibold">Timeline</th>
                <th className="text-left py-3 font-semibold">Cost</th>
              </tr></thead>
              <tbody className="text-luxury-500">
                <tr className="border-b border-luxury-200 dark:border-white/5"><td className="py-3">Standard</td><td>5-7 business days</td><td>Free over ₹499</td></tr>
                <tr className="border-b border-luxury-200 dark:border-white/5"><td className="py-3">Express</td><td>1-3 business days</td><td>₹99</td></tr>
                <tr><td className="py-3">Same Day</td><td>Within 24 hours</td><td>₹199 (Bangalore only)</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Package className="w-5 h-5 text-accent-500" /> Order Tracking</h2>
          <p className="text-luxury-600 dark:text-luxury-400 text-sm leading-relaxed">
            Once your order ships, you will receive an email and SMS with a tracking link. You can also track your order anytime from your account dashboard under &quot;My Orders.&quot;
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><MapPin className="w-5 h-5 text-accent-500" /> Delivery Coverage</h2>
          <p className="text-luxury-600 dark:text-luxury-400 text-sm leading-relaxed">
            We deliver to over 19,000 pincodes across India. Enter your pincode at checkout to confirm availability.
          </p>
        </section>
      </div>
    </SimplePageLayout>
  );
}
