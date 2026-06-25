import SimplePageLayout from '@/components/layout/SimplePageLayout';
import { Briefcase, MapPin, Clock, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = { title: 'Careers' };

const openings = [
  { title: 'Senior Frontend Engineer', location: 'Bangalore / Remote', type: 'Full-time' },
  { title: 'Product Designer', location: 'Bangalore', type: 'Full-time' },
  { title: 'Backend Developer (Node.js)', location: 'Remote', type: 'Full-time' },
  { title: 'Customer Success Manager', location: 'Bangalore', type: 'Full-time' },
];

export default function CareersPage() {
  return (
    <SimplePageLayout title="Careers" subtitle="Join our team and help shape the future of premium shopping.">
      <div className="space-y-10">
        <section>
          <h2 className="text-2xl font-bold font-display mb-4">Why EasyBuy?</h2>
          <p className="text-luxury-600 dark:text-luxury-400 leading-relaxed mb-4">
            We're building something special. Our team is small, ambitious, and deeply passionate about creating exceptional experiences. If you love solving hard problems and care about the details, you'll fit right in.
          </p>
          <ul className="space-y-2 text-sm text-luxury-500">
            <li>• Competitive salary + equity options</li>
            <li>• Flexible work hours & remote-friendly</li>
            <li>• Learning budget & conference sponsorship</li>
            <li>• Health insurance for you and your family</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold font-display mb-6">Open Positions</h2>
          <div className="space-y-3">
            {openings.map((job) => (
              <div key={job.title} className="flex items-center justify-between p-5 rounded-xl border border-luxury-200 dark:border-white/5 hover:border-accent-500/30 transition-colors group">
                <div>
                  <h3 className="font-semibold mb-1 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">{job.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-luxury-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{job.type}</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-luxury-400 group-hover:text-accent-500 transition-colors" />
              </div>
            ))}
          </div>
        </section>

        <p className="text-sm text-luxury-500">Don't see a fit? Send your resume to <span className="text-accent-600 dark:text-accent-400">careers@easybuy.com</span></p>
      </div>
    </SimplePageLayout>
  );
}
