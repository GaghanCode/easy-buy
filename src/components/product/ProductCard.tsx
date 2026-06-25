'use client';

import { useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star, Package, Eye } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import type { IProduct } from '@/types';
import { toast } from '@/components/ui/Toast';
import gsap from 'gsap';

export default function ProductCard({ product }: { product: IProduct }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggle, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product._id);

  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  // GSAP: Enhanced image zoom on hover
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const ctx = gsap.context(() => {
      const img = imageRef.current?.querySelector('img') || imageRef.current;
      const actions = actionsRef.current;

      if (img) {
        card.addEventListener('mouseenter', () => {
          gsap.to(img, { scale: 1.08, duration: 0.6, ease: 'power2.out' });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(img, { scale: 1, duration: 0.6, ease: 'power2.out' });
        });
      }

      if (actions) {
        card.addEventListener('mouseenter', () => {
          gsap.to(actions, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(actions, { y: '100%', opacity: 0, duration: 0.3, ease: 'power2.in' });
        });
      }

      // Subtle 3D tilt on hover
      card.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(card, {
          rotateY: x * 6,
          rotateX: -y * 6,
          duration: 0.4,
          ease: 'power2.out',
          transformPerspective: 800,
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
      });
    }, cardRef);

    return () => ctx.revert();
  }, []);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    openCart();
    toast('success', `${product.name} added to cart`);
  }

  function handleToggleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggle(product);
    toast('success', wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  }

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  const hasImage = product.images && product.images.length > 0 && product.images[0] !== '';

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.35, ease: [0.33, 1, 0.68, 1] }}>
      <Link href={`/product/${product._id}`} className="block group cursor-pointer">
        <div ref={cardRef} className="product-card-hover bg-white dark:bg-surface-800 rounded-3xl border border-luxury-200/60 dark:border-white/5 overflow-hidden" style={{ transformStyle: 'preserve-3d' }}>
          {/* Image */}
          <div ref={imageRef} className="relative aspect-square bg-luxury-100 dark:bg-surface-700 overflow-hidden">
            {hasImage ? (
              <Image
                src={product.images[0]}
                alt={product.name}
                fill
                className="object-cover transition-none"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-luxury-100 to-luxury-200 dark:from-surface-700 dark:to-surface-800">
                <Package className="w-10 h-10 text-luxury-300 dark:text-luxury-600" />
                <span className="text-xs text-luxury-400 dark:text-luxury-600 font-medium">No image</span>
              </div>
            )}

            {/* Overlay gradient on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              {discount > 0 && (
                <span className="px-2.5 py-1 bg-red-500 text-white text-[10px] font-bold rounded-xl shadow-lg shadow-red-500/30 tracking-wide uppercase">
                  -{discount}%
                </span>
              )}
              {product.featured && (
                <span className="px-2.5 py-1 bg-gradient-to-r from-accent-400 to-accent-600 text-white text-[10px] font-bold rounded-xl shadow-lg shadow-accent-500/30 tracking-wide uppercase">
                  Featured
                </span>
              )}
            </div>

            {/* Wishlist button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleToggleWishlist}
              className={`absolute top-3 right-3 p-2.5 rounded-2xl shadow-lg backdrop-blur-xl transition-all duration-300 z-10 cursor-pointer ${
                wishlisted
                  ? 'bg-red-500/90 text-white shadow-red-500/20'
                  : 'bg-white/70 dark:bg-surface-800/70 text-luxury-600 dark:text-luxury-400 hover:bg-white dark:hover:bg-surface-800 hover:text-red-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
            </motion.button>

            {/* Quick actions — GSAP revealed on hover */}
            <div ref={actionsRef} className="absolute bottom-0 inset-x-0 p-3 translate-y-full opacity-0 z-10" style={{ willChange: 'transform, opacity' }}>
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-luxury-900/95 dark:bg-accent-500/95 text-white text-sm font-semibold rounded-2xl backdrop-blur-xl shadow-xl cursor-pointer transition-colors duration-200 hover:bg-luxury-800 dark:hover:bg-accent-600"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </motion.button>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center w-12 h-12 bg-white/90 dark:bg-surface-800/90 rounded-2xl backdrop-blur-xl shadow-xl cursor-pointer hover:bg-white dark:hover:bg-surface-800 transition-colors"
                >
                  <Eye className="w-4 h-4 text-luxury-700 dark:text-luxury-300" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="p-5">
            <p className="text-[10px] text-accent-600 dark:text-accent-400 mb-1.5 uppercase tracking-[0.15em] font-semibold">{product.category}</p>
            <h3 className="font-semibold text-sm truncate mb-2 text-luxury-900 dark:text-luxury-100 group-hover:text-accent-700 dark:group-hover:text-accent-400 transition-colors duration-300">{product.name}</h3>
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5 px-2 py-0.5 bg-accent-50 dark:bg-accent-500/10 rounded-lg">
                <Star className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
                <span className="text-xs font-bold text-accent-700 dark:text-accent-400">{product.rating.toFixed(1)}</span>
              </div>
              <span className="text-xs text-luxury-400 dark:text-luxury-500">({product.reviewCount} reviews)</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-luxury-900 dark:text-luxury-100">₹{product.price.toFixed(2)}</span>
                {product.comparePrice && (
                  <span className="text-sm text-luxury-400 dark:text-luxury-500 line-through">₹{product.comparePrice.toFixed(2)}</span>
                )}
              </div>
              {discount > 0 && (
                <span className="text-xs font-bold text-red-500 dark:text-red-400">Save ₹{(product.comparePrice! - product.price).toFixed(2)}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
