import SimplePageLayout from '@/components/layout/SimplePageLayout';
import { Calendar, ArrowRight } from 'lucide-react';

export const metadata = { title: 'Blog' };

const posts = [
  { title: 'EasyBuy 2.0: What\u2019s New', date: 'Jun 10, 2026', excerpt: 'A look at the latest features including improved checkout, wishlist, and our new premium product curation.' },
  { title: 'How We Curate Our Products', date: 'May 22, 2026', excerpt: 'Every product on EasyBuy goes through a rigorous quality check. Here is our process.' },
  { title: 'Sustainable Shopping Guide 2026', date: 'May 5, 2026', excerpt: 'Our picks for eco-friendly products that do not compromise on quality or style.' },
  { title: 'Behind the Scenes: EasyBuy Design System', date: 'Apr 18, 2026', excerpt: 'A deep dive into how we built our premium design language and animation system.' },
];

export default function BlogPage() {
  return (
    <SimplePageLayout title="Blog" subtitle="Stories, updates, and insights from the EasyBuy team.">
      <div className="space-y-6">
        {posts.map((post) => (
          <article key={post.title} className="group p-6 rounded-xl border border-luxury-200 dark:border-white/5 hover:border-accent-500/30 transition-colors cursor-pointer">
            <div className="flex items-center gap-2 text-xs text-luxury-500 mb-3">
              <Calendar className="w-3 h-3" />
              {post.date}
            </div>
            <h2 className="text-xl font-bold font-display mb-2 group-hover:text-accent-600 dark:group-hover:text-accent-400 transition-colors">{post.title}</h2>
            <p className="text-sm text-luxury-500 leading-relaxed mb-3">{post.excerpt}</p>
            <span className="text-sm font-medium text-accent-600 dark:text-accent-400 inline-flex items-center gap-1">
              Read more <ArrowRight className="w-3 h-3" />
            </span>
          </article>
        ))}
      </div>
    </SimplePageLayout>
  );
}
