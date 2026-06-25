'use client';
import { useEffect, useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  Heart, ShoppingBag, Star, Minus, Plus, Truck, Shield, RotateCcw,
  ChevronRight, Package, Tag, BarChart3, Check, MessageSquare,
  ThumbsUp, Clock, Award, Zap, ArrowLeft, Share2, Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { SpotlightCard, TiltCard } from '@/components/animations/MotionComponents';
import { GSAPReveal, GSAPStagger } from '@/components/animations/GSAPAnimations';
import { useCartStore } from '@/stores/cartStore';
import { useWishlistStore } from '@/stores/wishlistStore';
import { toast } from '@/components/ui/Toast';
import type { IProduct, IReview } from '@/types';
import { MOCK_PRODUCTS } from '@/lib/mock-products';
import ProductCard from '@/components/product/ProductCard';

// ─── Mock Reviews Fallback ───
const MOCK_REVIEWS: Record<string, IReview[]> = {
  default: [
    { _id: 'r1', user: { _id: 'u1', name: 'Arjun Mehta', email: '', role: 'user', avatar: '', addresses: [], isVerified: true, createdAt: '', updatedAt: '' }, product: '', rating: 5, comment: 'Absolutely love this product! The quality is outstanding and it exceeded all my expectations. Would highly recommend to anyone.', createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
    { _id: 'r2', user: { _id: 'u2', name: 'Priya Sharma', email: '', role: 'user', avatar: '', addresses: [], isVerified: true, createdAt: '', updatedAt: '' }, product: '', rating: 4, comment: 'Great value for money. Build quality is solid and it works exactly as described. Shipping was fast too.', createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
    { _id: 'r3', user: { _id: 'u3', name: 'Rahul Verma', email: '', role: 'user', avatar: '', addresses: [], isVerified: true, createdAt: '', updatedAt: '' }, product: '', rating: 5, comment: 'This is my second purchase and the quality remains consistent. The attention to detail is impressive.', createdAt: new Date(Date.now() - 86400000 * 12).toISOString() },
    { _id: 'r4', user: { _id: 'u4', name: 'Anita Desai', email: '', role: 'user', avatar: '', addresses: [], isVerified: true, createdAt: '', updatedAt: '' }, product: '', rating: 4, comment: 'Very satisfied with this purchase. Looks premium and feels durable. Only minor issue was packaging.', createdAt: new Date(Date.now() - 86400000 * 20).toISOString() },
    { _id: 'r5', user: { _id: 'u5', name: 'Karan Patel', email: '', role: 'user', avatar: '', addresses: [], isVerified: true, createdAt: '', updatedAt: '' }, product: '', rating: 5, comment: 'Best in class! I compared several options before buying and this was the clear winner. No regrets at all.', createdAt: new Date(Date.now() - 86400000 * 30).toISOString() },
  ],
};

type TabId = 'description' | 'specifications' | 'reviews';

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<IProduct | null>(null);
  const [reviews, setReviews] = useState<IReview[]>([]);
  const [related, setRelated] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState<TabId>('description');
  const [imageZoom, setImageZoom] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggle, isWishlisted } = useWishlistStore();

  // Rating breakdown
  const ratingBreakdown = useMemo(() => {
    if (reviews.length === 0 && product) {
      // Generate from product rating
      const total = product.reviewCount || 20;
      const avg = product.rating;
      const dist = [
        Math.round(total * (avg >= 4.5 ? 0.65 : avg >= 4 ? 0.5 : 0.3)),
        Math.round(total * (avg >= 4.5 ? 0.22 : avg >= 4 ? 0.28 : 0.25)),
        Math.round(total * (avg >= 4.5 ? 0.08 : avg >= 4 ? 0.12 : 0.2)),
        Math.round(total * (avg >= 4.5 ? 0.03 : avg >= 4 ? 0.06 : 0.15)),
        Math.round(total * (avg >= 4.5 ? 0.02 : avg >= 4 ? 0.04 : 0.1)),
      ];
      return dist;
    }
    const dist = [0, 0, 0, 0, 0];
    reviews.forEach(r => { if (r.rating >= 1 && r.rating <= 5) dist[5 - r.rating]++; });
    return dist;
  }, [reviews, product]);

  const totalRatings = useMemo(() => ratingBreakdown.reduce((a, b) => a + b, 0), [ratingBreakdown]);

  // Savings
  const savings = product?.comparePrice ? product.comparePrice - product.price : 0;
  const savingsPercent = product?.comparePrice ? Math.round((savings / product.comparePrice) * 100) : 0;

  useEffect(() => {
    if (!id) return;
    Promise.all([
      fetch(`/api/products/${id}`).then(r => r.json()).catch(() => null),
      fetch(`/api/products/${id}/reviews?productId=${id}`).then(r => r.json()).catch(() => null),
    ]).then(([prodRes, revRes]) => {
      if (prodRes?.success && prodRes.data) {
        setProduct(prodRes.data);
        fetch(`/api/products?category=${prodRes.data.category}&limit=5`).then(r => r.json()).then(r => {
          if (r.success) setRelated((r.data || []).filter((p: IProduct) => p._id !== id).slice(0, 4));
        }).catch(() => {});
      } else {
        // Fallback to mock
        const mock = MOCK_PRODUCTS.find(p => p._id === id) || MOCK_PRODUCTS[0];
        setProduct(mock);
        setReviews(MOCK_REVIEWS.default.map(r => ({ ...r, product: mock._id })));
        setRelated(MOCK_PRODUCTS.filter(p => p.category === mock.category && p._id !== mock._id).slice(0, 4));
      }
      if (revRes?.success && revRes.data?.length > 0) {
        setReviews(revRes.data);
      }
    }).catch(() => {
      const mock = MOCK_PRODUCTS.find(p => p._id === id) || MOCK_PRODUCTS[0];
      setProduct(mock);
      setReviews(MOCK_REVIEWS.default.map(r => ({ ...r, product: mock._id })));
      setRelated(MOCK_PRODUCTS.filter(p => p.category === mock.category && p._id !== mock._id).slice(0, 4));
    }).finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="skeleton h-4 w-48 rounded mb-6" />
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div><div className="skeleton aspect-square rounded-3xl" /><div className="flex gap-3 mt-4">{[1,2,3,4].map(i => <div key={i} className="skeleton w-20 h-20 rounded-xl" />)}</div></div>
        <div className="space-y-5"><div className="skeleton h-5 w-24 rounded-full" /><div className="skeleton h-9 w-3/4 rounded" /><div className="skeleton h-5 w-40 rounded" /><div className="skeleton h-10 w-48 rounded-xl" /><div className="skeleton h-20 w-full rounded-xl" /><div className="skeleton h-14 w-full rounded-2xl" /></div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <Package className="w-16 h-16 mx-auto text-luxury-300 dark:text-luxury-600 mb-4" />
      <h2 className="text-2xl font-bold mb-2">Product not found</h2>
      <p className="text-luxury-500 mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/shop" className="inline-flex items-center gap-2 text-accent-600 dark:text-accent-400 font-semibold hover:underline"><ArrowLeft className="w-4 h-4" /> Back to Shop</Link>
    </div>
  );

  const wishlisted = isWishlisted(product._id);

  function handleAddToCart() {
    addItem(product!, quantity);
    openCart();
    toast('success', `${product!.name} added to cart`);
  }

  const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
    { id: 'description', label: 'Description', icon: MessageSquare },
    { id: 'specifications', label: 'Specifications', icon: BarChart3 },
    { id: 'reviews', label: `Reviews (${totalRatings})`, icon: Star },
  ];

  const formattedDate = (iso: string) => {
    try { return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch { return ''; }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-10">
      {/* ─── Breadcrumb ─── */}
      <nav className="flex items-center gap-2 text-sm text-luxury-500 dark:text-luxury-400 mb-6">
        <Link href="/" className="hover:text-accent-600 dark:hover:text-accent-400 transition-colors">Home</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/shop" className="hover:text-accent-600 dark:hover:text-accent-400 transition-colors">Shop</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={`/shop?category=${product.category}`} className="hover:text-accent-600 dark:hover:text-accent-400 transition-colors">{product.category}</Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-luxury-900 dark:text-luxury-100 font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* ─── Main Grid ─── */}
      <div className="grid md:grid-cols-2 gap-8 lg:gap-14">
        {/* ═══ Image Gallery ═══ */}
        <div>
          <div
            className={`aspect-square rounded-3xl overflow-hidden bg-luxury-100 dark:bg-surface-800 relative group cursor-crosshair ${imageZoom ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
            onClick={() => setImageZoom(!imageZoom)}
            onMouseLeave={() => setImageZoom(false)}
          >
            {product.images[selectedImage] ? (
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className={`object-cover transition-transform duration-500 ${imageZoom ? 'scale-150' : 'group-hover:scale-105'}`}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                <Package className="w-20 h-20 text-luxury-300 dark:text-luxury-600" />
                <span className="text-luxury-400 text-sm">No image available</span>
              </div>
            )}
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.comparePrice && (
                <span className="bg-red-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  -{savingsPercent}% OFF
                </span>
              )}
              {product.featured && (
                <span className="bg-accent-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                  <Award className="w-3 h-3" /> Featured
                </span>
              )}
            </div>
            {/* Quick actions */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={(e) => { e.stopPropagation(); toggle(product); toast('success', wishlisted ? 'Removed from wishlist' : 'Added to wishlist'); }} className={`p-2.5 rounded-full backdrop-blur-md shadow-lg transition-all ${wishlisted ? 'bg-red-500 text-white' : 'bg-white/80 dark:bg-surface-800/80 text-luxury-700 dark:text-luxury-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-500'}`}>
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
              <button onClick={(e) => e.stopPropagation()} className="p-2.5 rounded-full bg-white/80 dark:bg-surface-800/80 backdrop-blur-md shadow-lg text-luxury-700 dark:text-luxury-300 hover:bg-accent-50 dark:hover:bg-accent-500/10 hover:text-accent-600 transition-all">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => { setSelectedImage(i); setImageZoom(false); }}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${i === selectedImage ? 'border-accent-500 shadow-md shadow-accent-500/20' : 'border-luxury-200 dark:border-white/10 hover:border-accent-300'}`}
                >
                  <Image src={img} alt="" width={80} height={80} className="object-cover w-full h-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ═══ Product Info ═══ */}
        <div className="lg:py-2">
          {/* Category */}
          <Link href={`/shop?category=${product.category}`} className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-widest uppercase text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300 transition-colors mb-3">
            <Tag className="w-3 h-3" /> {product.category}
          </Link>

          {/* Name */}
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-display leading-tight mb-4">{product.name}</h1>

          {/* Rating row */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`w-4.5 h-4.5 ${i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-luxury-200 dark:text-luxury-700'}`} />
              ))}
            </div>
            <span className="text-sm font-semibold text-luxury-700 dark:text-luxury-300">{product.rating.toFixed(1)}</span>
            <button onClick={() => setActiveTab('reviews')} className="text-sm text-luxury-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors underline underline-offset-2">
              ({product.reviewCount} reviews)
            </button>
            <span className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
              <ThumbsUp className="w-3.5 h-3.5" /> {Math.round(product.rating / 5 * 96 + 4)}% positive
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3 mb-6 p-4 rounded-2xl bg-luxury-50 dark:bg-surface-800/50 border border-luxury-200/60 dark:border-white/5">
            <span className="text-3xl sm:text-4xl font-bold text-luxury-900 dark:text-white">₹{product.price.toFixed(2)}</span>
            {product.comparePrice && (
              <>
                <span className="text-lg text-luxury-400 line-through mb-1">₹{product.comparePrice.toFixed(2)}</span>
                <Badge variant="success" className="mb-1">Save ₹{savings.toFixed(2)}</Badge>
              </>
            )}
          </div>

          {/* Short description */}
          <p className="text-luxury-600 dark:text-luxury-400 leading-relaxed mb-6">{product.description}</p>

          {/* Stock status */}
          <div className="flex items-center gap-2 mb-6">
            {product.stock > 0 ? (
              <>
                <span className="flex items-center gap-1.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  <Check className="w-4 h-4" /> In Stock
                </span>
                <span className="text-sm text-luxury-400">({product.stock} available)</span>
              </>
            ) : (
              <span className="flex items-center gap-1.5 text-sm font-medium text-red-500">
                <Clock className="w-4 h-4" /> Out of Stock
              </span>
            )}
          </div>

          {/* Quantity + Actions */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex items-center border-2 border-luxury-200 dark:border-white/10 rounded-2xl overflow-hidden">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 hover:bg-luxury-100 dark:hover:bg-surface-700 transition-colors" disabled={product.stock === 0}><Minus className="w-4 h-4" /></button>
              <span className="w-14 text-center font-bold text-lg tabular-nums">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="p-3 hover:bg-luxury-100 dark:hover:bg-surface-700 transition-colors" disabled={product.stock === 0}><Plus className="w-4 h-4" /></button>
            </div>
            <Button onClick={handleAddToCart} size="lg" icon={<ShoppingBag className="w-5 h-5" />} className="flex-1 text-base" disabled={product.stock === 0}>
              Add to Cart
            </Button>
            <button onClick={() => { toggle(product); toast('success', wishlisted ? 'Removed from wishlist' : 'Added to wishlist'); }} className={`p-3.5 rounded-2xl border-2 transition-all duration-200 ${wishlisted ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-500' : 'border-luxury-200 dark:border-white/10 hover:border-red-300 dark:hover:border-red-500/50 hover:text-red-500'}`}>
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Buy Now */}
          <Button onClick={handleAddToCart} variant="secondary" size="lg" className="w-full mb-8" disabled={product.stock === 0}>
            Buy Now — ₹{(product.price * quantity).toFixed(2)}
          </Button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Truck, label: 'Free Shipping', desc: 'Orders over ₹500' },
              { icon: Shield, label: 'Secure Payment', desc: '256-bit SSL' },
              { icon: RotateCcw, label: '30-Day Returns', desc: 'Hassle-free' },
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-luxury-50 dark:bg-surface-800/50 border border-luxury-200/40 dark:border-white/5 text-center group hover:border-accent-300/50 dark:hover:border-accent-500/20 transition-all duration-200">
                <f.icon className="w-5 h-5 text-accent-600 dark:text-accent-400 group-hover:scale-110 transition-transform" />
                <span className="text-xs font-semibold text-luxury-800 dark:text-luxury-200">{f.label}</span>
                <span className="text-[10px] text-luxury-400">{f.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ Tabbed Content ═══ */}
      <div className="mt-16 lg:mt-20">
        {/* Tab headers */}
        <div className="flex gap-1 p-1.5 bg-luxury-100 dark:bg-surface-800 rounded-2xl mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 whitespace-nowrap flex-1 justify-center ${activeTab === tab.id ? 'bg-white dark:bg-surface-700 text-luxury-900 dark:text-white shadow-sm' : 'text-luxury-500 hover:text-luxury-700 dark:hover:text-luxury-300 hover:bg-white/50 dark:hover:bg-surface-700/50'}`}
            >
              <tab.icon className="w-4 h-4" /> {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === 'description' && (
            <motion.div key="desc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                <h3 className="text-xl font-bold font-display mb-4">About this product</h3>
                <p className="text-luxury-600 dark:text-luxury-400 leading-relaxed text-base">{product.description}</p>
                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                  {[
                    { icon: Package, label: 'Premium Quality', desc: 'Carefully sourced and tested for excellence' },
                    { icon: Zap, label: 'Fast Delivery', desc: 'Dispatched within 24 hours of order' },
                    { icon: Award, label: 'Warranty Included', desc: 'Manufacturer warranty on all products' },
                    { icon: Eye, label: 'Quality Inspected', desc: 'Every item checked before shipping' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-3 p-4 rounded-xl bg-luxury-50 dark:bg-surface-800/50">
                      <item.icon className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-sm text-luxury-800 dark:text-luxury-200">{item.label}</p>
                        <p className="text-xs text-luxury-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'specifications' && (
            <motion.div key="spec" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <h3 className="text-xl font-bold font-display mb-6">Product Specifications</h3>
              <div className="rounded-2xl border border-luxury-200/60 dark:border-white/5 overflow-hidden">
                {[
                  { label: 'Product Name', value: product.name },
                  { label: 'Category', value: product.category },
                  { label: 'Price', value: `₹${product.price.toFixed(2)}` },
                  { label: 'Compare Price', value: product.comparePrice ? `₹${product.comparePrice.toFixed(2)}` : 'N/A' },
                  { label: 'Rating', value: `${product.rating.toFixed(1)} / 5.0` },
                  { label: 'Total Reviews', value: String(product.reviewCount) },
                  { label: 'Stock Available', value: `${product.stock} units` },
                  { label: 'Featured', value: product.featured ? 'Yes' : 'No' },
                  { label: 'SKU', value: product._id.toUpperCase() },
                  { label: 'Added', value: formattedDate(product.createdAt) },
                ].map((spec, i) => (
                  <div key={i} className={`flex items-center px-6 py-4 ${i % 2 === 0 ? 'bg-luxury-50 dark:bg-surface-800/30' : 'bg-white dark:bg-surface-900'} ${i > 0 ? 'border-t border-luxury-200/40 dark:border-white/5' : ''}`}>
                    <span className="w-40 flex-shrink-0 text-sm font-medium text-luxury-500">{spec.label}</span>
                    <span className="text-sm font-semibold text-luxury-800 dark:text-luxury-200">{spec.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'reviews' && (
            <motion.div key="rev" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Rating summary */}
                <div className="lg:col-span-1">
                  <div className="p-6 rounded-2xl bg-luxury-50 dark:bg-surface-800/50 border border-luxury-200/60 dark:border-white/5 sticky top-24">
                    <div className="text-center mb-6">
                      <p className="text-5xl font-bold font-display text-luxury-900 dark:text-white">{product.rating.toFixed(1)}</p>
                      <div className="flex justify-center gap-1 my-2">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={`w-5 h-5 ${i < Math.round(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-luxury-200 dark:text-luxury-700'}`} />
                        ))}
                      </div>
                      <p className="text-sm text-luxury-500">{totalRatings} ratings</p>
                    </div>
                    {/* Rating bars */}
                    <div className="space-y-2.5">
                      {ratingBreakdown.map((count, idx) => {
                        const stars = 5 - idx;
                        const pct = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
                        return (
                          <div key={stars} className="flex items-center gap-2">
                            <span className="text-xs font-medium text-luxury-500 w-4">{stars}</span>
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 flex-shrink-0" />
                            <div className="flex-1 h-2.5 bg-luxury-200 dark:bg-surface-700 rounded-full overflow-hidden">
                              <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, delay: idx * 0.1 }} className="h-full bg-amber-400 rounded-full" />
                            </div>
                            <span className="text-xs text-luxury-400 w-8 text-right">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Review cards */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold font-display">Customer Reviews</h3>
                    <Button variant="outline" size="sm">Write a Review</Button>
                  </div>
                  {reviews.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-luxury-50 dark:bg-surface-800/50 text-center">
                      <MessageSquare className="w-10 h-10 mx-auto text-luxury-300 dark:text-luxury-600 mb-3" />
                      <p className="text-luxury-500 text-sm">No reviews yet. Be the first to share your experience!</p>
                    </div>
                  ) : (
                    reviews.map((r) => (
                      <div key={r._id} className="p-5 rounded-2xl bg-white dark:bg-surface-800 border border-luxury-200/60 dark:border-white/5 hover:border-accent-300/40 dark:hover:border-accent-500/10 transition-all duration-200">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-300 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                              {(typeof r.user === 'object' ? r.user.name : 'U').charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-sm text-luxury-900 dark:text-luxury-100">{typeof r.user === 'object' ? r.user.name : 'User'}</p>
                              <p className="text-xs text-luxury-400">{formattedDate(r.createdAt)}</p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`w-3.5 h-3.5 ${i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-luxury-200 dark:text-luxury-700'}`} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-luxury-600 dark:text-luxury-400 leading-relaxed">{r.comment}</p>
                        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-luxury-200/40 dark:border-white/5">
                          <button className="flex items-center gap-1.5 text-xs text-luxury-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                            <ThumbsUp className="w-3.5 h-3.5" /> Helpful
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ═══ Related Products ═══ */}
      {related.length > 0 && (
        <div className="mt-16 lg:mt-20">
          <GSAPReveal y={40}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold font-display">You May Also Like</h2>
                <p className="text-sm text-luxury-500 mt-1">More from {product.category}</p>
              </div>
              <Link href={`/shop?category=${product.category}`} className="hidden sm:inline-flex items-center gap-2 text-accent-600 dark:text-accent-400 font-semibold hover:text-accent-700 transition-colors">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </GSAPReveal>
          <GSAPStagger y={50} scale={0.94} staggerAmount={0.4} staggerFrom="start" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <TiltCard key={p._id} className="rounded-2xl" maxTilt={5}>
                <SpotlightCard className="rounded-2xl">
                  <ProductCard product={p} />
                </SpotlightCard>
              </TiltCard>
            ))}
          </GSAPStagger>
        </div>
      )}
    </div>
  );
}
