'use client';
import Link from 'next/link';
import { useWishlistStore } from '@/stores/wishlistStore';
import { useCartStore } from '@/stores/cartStore';
import ProductCard from '@/components/product/ProductCard';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';
import { toast } from '@/components/ui/Toast';
import { Heart } from 'lucide-react';

export default function WishlistPage() {
  const { items, clear } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);

  if (items.length === 0) return (
    <div className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 dark:from-surface-950 dark:via-rose-950/20 dark:to-surface-950" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-48 h-48 bg-pink-200/30 dark:bg-pink-500/10 rounded-full blur-[30px]" />
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-purple-200/30 dark:bg-purple-500/10 rounded-full blur-[30px]" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        <EmptyState type="wishlist" title="Your wishlist is empty" description="Save products you love for later." action={<Link href="/shop"><Button>Browse Products</Button></Link>} />
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 dark:from-surface-950 dark:via-rose-950/20 dark:to-surface-950" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-64 h-64 bg-pink-200/20 dark:bg-pink-500/5 rounded-full blur-[40px]" />
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-200/20 dark:bg-purple-500/5 rounded-full blur-[40px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-rose-100/30 dark:bg-rose-500/3 rounded-full blur-[50px]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-500/20 dark:from-pink-500/10 dark:to-rose-500/10">
              <Heart className="w-5 h-5 text-pink-500" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">My Wishlist</h1>
              <p className="text-sm text-luxury-500">{items.length} saved item{items.length !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => { items.forEach(i => addItem(i)); toast('success', 'All items added to cart'); }} className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl hover:from-pink-600 hover:to-rose-600 transition-all shadow-lg shadow-pink-500/20">Add All to Cart</button>
            <button onClick={clear} className="px-4 py-2 text-sm text-red-500 font-medium hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors">Clear All</button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      </div>
    </div>
  );
}
