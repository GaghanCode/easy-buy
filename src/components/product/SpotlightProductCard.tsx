'use client';

import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { Star, ShoppingCart, Heart, Package } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { toast } from '@/components/ui/Toast';
import type { IProduct } from '@/types';

interface SpotlightProductCardProps {
  product: IProduct;
}

export default function SpotlightProductCard({ product }: SpotlightProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggle, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product._id);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current || !isHovered) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePosition({ x, y });
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      setRotateX(((y - centerY) / centerY) * -8);
      setRotateY(((x - centerX) / centerX) * 8);
    };
    if (isHovered) window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHovered]);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => { setIsHovered(false); setRotateX(0); setRotateY(0); };

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault(); e.stopPropagation();
    addItem(product); openCart();
    toast('success', `${product.name} added to cart`);
  }

  function handleToggleWishlist(e: React.MouseEvent) {
    e.preventDefault(); e.stopPropagation();
    toggle(product);
    toast('success', wishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  }

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100) : 0;
  const hasImage = product.images?.length > 0 && product.images[0] !== '';

  const badge = product.featured ? 'Featured' : discount > 0 ? `-${discount}%` : product.stock < 10 ? 'Low Stock' : '';

  return (
    <Link href={`/product/${product._id}`} className="block">
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full"
        style={{ perspective: '1000px' }}
      >
        <div
          className="relative overflow-hidden rounded-3xl bg-white dark:bg-surface-800 border border-luxury-200/60 dark:border-white/5 transition-all duration-300 ease-out"
          style={{
            transform: isHovered
              ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`
              : 'rotateX(0deg) rotateY(0deg) scale(1)',
            transformStyle: 'preserve-3d',
            transition: 'transform 0.1s ease-out',
          }}
        >
          {/* Spotlight Effect */}
          {isHovered && (
            <div
              className="absolute inset-0 pointer-events-none z-10"
              style={{
                background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.15), transparent 40%)`,
              }}
            />
          )}

          {/* Glow Effect */}
          {isHovered && (
            <div
              className="absolute inset-0 pointer-events-none z-0 blur-xl"
              style={{
                opacity: 0.6,
                background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(168,131,80,0.3), transparent 60%)`,
              }}
            />
          )}

          {/* Content */}
          <div className="relative z-20">
            {/* Image Section */}
            <div className="relative aspect-square overflow-hidden bg-luxury-100 dark:bg-surface-700">
              {hasImage ? (
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500"
                  style={{ transform: isHovered ? 'scale(1.1)' : 'scale(1)' }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-luxury-100 to-luxury-200 dark:from-surface-700 dark:to-surface-800">
                  <Package className="w-10 h-10 text-luxury-300 dark:text-luxury-600" />
                  <span className="text-xs text-luxury-400 dark:text-luxury-600 font-medium">No image</span>
                </div>
              )}

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {badge && (
                <span className="absolute top-4 right-4 px-2.5 py-1 bg-gradient-to-r from-accent-400 to-accent-600 text-white text-[10px] font-bold rounded-xl shadow-lg shadow-accent-500/30 tracking-wide uppercase z-10">
                  {badge}
                </span>
              )}

              <button
                onClick={handleToggleWishlist}
                className={`absolute top-4 left-4 p-2.5 rounded-2xl shadow-lg backdrop-blur-xl transition-all duration-300 z-10 cursor-pointer ${
                  wishlisted
                    ? 'bg-red-500/90 text-white shadow-red-500/20'
                    : 'bg-white/70 dark:bg-surface-800/70 text-luxury-600 dark:text-luxury-400 hover:bg-white dark:hover:bg-surface-800 hover:text-red-500'
                }`}
                aria-label="Add to wishlist"
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Details Section */}
            <div className="p-5 space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] text-accent-600 dark:text-accent-400 uppercase tracking-[0.15em] font-semibold">{product.category}</p>
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-accent-50 dark:bg-accent-500/10 rounded-lg">
                    <Star className="w-3.5 h-3.5 fill-accent-400 text-accent-400" />
                    <span className="text-xs font-bold text-accent-700 dark:text-accent-400">{product.rating.toFixed(1)}</span>
                  </div>
                </div>
                <h3 className="font-semibold text-sm truncate text-luxury-900 dark:text-luxury-100">{product.name}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 text-luxury-500 dark:text-luxury-500">
                  {product.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-luxury-200/60 dark:border-white/5">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xl font-bold text-luxury-900 dark:text-luxury-100">₹{product.price.toFixed(2)}</span>
                    {product.comparePrice && (
                      <span className="text-xs text-luxury-400 dark:text-luxury-500 line-through">₹{product.comparePrice.toFixed(2)}</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-luxury-900 dark:bg-accent-500 text-white text-sm font-semibold rounded-2xl shadow-lg cursor-pointer transition-colors duration-200 hover:bg-luxury-800 dark:hover:bg-accent-600"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>

              <div className="flex gap-2 flex-wrap pt-1">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">Free Shipping</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">Warranty</span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300">30-Day Returns</span>
              </div>
            </div>
          </div>

          {/* Border Glow */}
          {isHovered && (
            <div
              className="absolute inset-0 pointer-events-none z-30 rounded-3xl transition-opacity duration-300"
              style={{ opacity: 1, boxShadow: '0 0 40px rgba(168,131,80,0.2)' }}
            />
          )}
        </div>
      </div>
    </Link>
  );
}
