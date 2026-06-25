import SimplePageLayout from '@/components/layout/SimplePageLayout';
import { Users, Target, Lightbulb, Heart } from 'lucide-react';

export const metadata = { title: 'About Us' };

export default function AboutPage() {
  return (
    <SimplePageLayout title="About EasyBuy" subtitle="We're on a mission to make premium shopping accessible to everyone.">
      <div className="space-y-10">
        {/* Story */}
        <section>
          <h2 className="text-2xl font-bold font-display mb-4">Our Story</h2>
          <p className="text-luxury-600 dark:text-luxury-400 leading-relaxed">
            EasyBuy was founded with a simple belief: everyone deserves access to premium, curated products without the premium hassle. We started as a small team passionate about technology and design, and have grown into a trusted platform serving over 50,000 happy customers across India.
          </p>
        </section>

        {/* Values */}
        <section>
          <h2 className="text-2xl font-bold font-display mb-6">Our Values</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: Target, title: 'Quality First', desc: 'Every product is hand-picked and quality-checked before it reaches you.' },
              { icon: Heart, title: 'Customer Obsessed', desc: 'Your satisfaction is our top priority. 99% satisfaction rate and counting.' },
              { icon: Lightbulb, title: 'Innovation', desc: 'We constantly evolve our platform to deliver the best shopping experience.' },
              { icon: Users, title: 'Community', desc: 'We believe in building relationships, not just transactions.' },
            ].map((v) => (
              <div key={v.title} className="p-5 rounded-xl border border-luxury-200 dark:border-white/5">
                <v.icon className="w-6 h-6 text-accent-500 mb-3" />
                <h3 className="font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-luxury-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mission */}
        <section>
          <h2 className="text-2xl font-bold font-display mb-4">Our Mission</h2>
          <p className="text-luxury-600 dark:text-luxury-400 leading-relaxed">
            To be India's most trusted premium e-commerce platform — where quality meets innovation, and every purchase brings joy. We aim to bridge the gap between premium brands and everyday shoppers through transparent pricing, exceptional service, and a seamless shopping experience.
          </p>
        </section>

        <div className="pt-6 border-t border-luxury-200 dark:border-white/5">
          <p className="text-sm text-luxury-500">Based in Bangalore, India • Serving customers nationwide</p>
        </div>
      </div>
    </SimplePageLayout>
  );
}
