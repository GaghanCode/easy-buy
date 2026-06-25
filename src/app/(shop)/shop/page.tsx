'use client';
import { Suspense, useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '@/components/product/ProductCard';
import SpotlightProductCard from '@/components/product/SpotlightProductCard';
import Pagination from '@/components/ui/Pagination';
import { Select } from '@/components/ui/Input';
import { CATEGORIES, SORT_OPTIONS } from '@/lib/constants';
import { MOCK_PRODUCTS } from '@/lib/mock-products';
import { GSAPReveal } from '@/components/animations/GSAPAnimations';
import type { IProduct } from '@/types';
import gsap from 'gsap';

function ShopContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '-createdAt';
  const page = Number(searchParams.get('page')) || 1;
  const search = searchParams.get('search') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const gridRef = useRef<HTMLDivElement>(null);

  const updateParams = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    params.set('page', '1');
    router.push(`/shop?${params.toString()}`);
  }, [searchParams, router]);

  const LIMIT = 12;
  const [apiAvailable, setApiAvailable] = useState(true);

  // Fallback: filter/sort/paginate mock products client-side when API is unavailable
  const mockFiltered = useMemo(() => {
    let list = [...MOCK_PRODUCTS];
    if (category) list = list.filter(p => p.category === category);
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    if (minPrice) list = list.filter(p => p.price >= Number(minPrice));
    if (maxPrice) list = list.filter(p => p.price <= Number(maxPrice));
    const sortField = sort.startsWith('-') ? sort.slice(1) : sort;
    const sortDir = sort.startsWith('-') ? -1 : 1;
    list.sort((a, b) => {
      const av = a[sortField as keyof IProduct] ?? 0;
      const bv = b[sortField as keyof IProduct] ?? 0;
      if (av < bv) return -1 * sortDir;
      if (av > bv) return 1 * sortDir;
      return 0;
    });
    const total = list.length;
    const pages = Math.ceil(total / LIMIT) || 1;
    const paginated = list.slice((page - 1) * LIMIT, page * LIMIT);
    return { products: paginated, total, pages };
  }, [category, sort, page, search, minPrice, maxPrice]);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category) params.set('category', category);
    if (sort) params.set('sort', sort);
    if (search) params.set('search', search);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    params.set('page', String(page));
    params.set('limit', String(LIMIT));

    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.success && d.data && d.data.length > 0) {
          setProducts(d.data);
          setTotal(d.total || 0);
          setPages(d.pages || 1);
          setApiAvailable(true);
        } else {
          setApiAvailable(false);
        }
      })
      .catch(() => setApiAvailable(false))
      .finally(() => setLoading(false));
  }, [category, sort, page, search, minPrice, maxPrice]);

  // GSAP: Animate product grid when products change
  useEffect(() => {
    if (!gridRef.current || loading) return;
    const ctx = gsap.context(() => {
      const children = gridRef.current!.children;
      gsap.from(children, {
        y: 60,
        opacity: 0,
        scale: 0.92,
        duration: 0.6,
        stagger: { amount: 0.4, from: 'start' },
        ease: 'power3.out',
      });
    }, gridRef);
    return () => ctx.revert();
  }, [loading, page, category, sort]);

  // Use API data if available, otherwise use mock data
  const displayProducts = apiAvailable ? products : mockFiltered.products;
  const displayTotal = apiAvailable ? total : mockFiltered.total;
  const displayPages = apiAvailable ? pages : mockFiltered.pages;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <GSAPReveal y={30} duration={0.8}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold">{category || 'All Products'}</h1>
            <p className="text-sm text-gray-500 mt-1">{displayTotal} products found</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowFilters(!showFilters)} className="sm:hidden p-2 rounded-xl border border-gray-200 dark:border-white/10">
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            <Select options={SORT_OPTIONS.map(s => ({ label: s.label, value: s.value }))} value={sort} onChange={(e) => updateParams('sort', e.target.value)} className="w-48" />
          </div>
        </div>
      </GSAPReveal>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${showFilters ? 'block' : 'hidden'} sm:block w-full sm:w-56 flex-shrink-0`}>
          <GSAPReveal x={-30} y={0} duration={0.8} delay={0.2}>
            <div className="sticky top-24 space-y-6">
              <div>
                <h3 className="font-semibold text-sm mb-3">Categories</h3>
                <div className="space-y-2">
                  <button onClick={() => updateParams('category', '')} className={`block text-sm w-full text-left px-3 py-1.5 rounded-lg transition-colors ${!category ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'}`}>All</button>
                  {CATEGORIES.map((cat) => (
                    <button key={cat} onClick={() => updateParams('category', cat)} className={`block text-sm w-full text-left px-3 py-1.5 rounded-lg transition-colors ${category === cat ? 'bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5'}`}>{cat}</button>
                  ))}
                </div>
              </div>
              {category && (
                <button onClick={() => updateParams('category', '')} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600">
                  <X className="w-3 h-3" /> Clear filters
                </button>
              )}

              {/* Price Range Filter */}
              <div>
                <h3 className="font-semibold text-sm mb-3">Price Range</h3>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    value={minPrice}
                    onChange={(e) => updateParams('minPrice', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-surface-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
                    min="0"
                  />
                  <span className="text-gray-400 text-xs">—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={maxPrice}
                    onChange={(e) => updateParams('maxPrice', e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-surface-800 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500"
                    min="0"
                  />
                </div>
                {(minPrice || maxPrice) && (
                  <button
                    onClick={() => { updateParams('minPrice', ''); updateParams('maxPrice', ''); }}
                    className="mt-2 flex items-center gap-1 text-xs text-red-500 hover:text-red-600"
                  >
                    <X className="w-3 h-3" /> Clear price
                  </button>
                )}
              </div>
            </div>
          </GSAPReveal>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl border border-gray-200 dark:border-white/5 bg-white dark:bg-surface-800 p-4 space-y-4">
                  <div className="skeleton h-48 w-full rounded-xl" />
                  <div className="skeleton h-4 w-3/4 rounded" />
                  <div className="skeleton h-3 w-1/2 rounded" />
                  <div className="skeleton h-8 w-1/3 rounded-lg" />
                </div>
              ))}
            </div>
          ) : displayProducts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">No products found</p>
              <button onClick={() => router.push('/shop')} className="text-primary-600 font-medium mt-2">Clear filters</button>
            </div>
          ) : (
            <>
              <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayProducts.map((product) => (
                  <SpotlightProductCard key={product._id} product={product} />
                ))}
              </div>
              <div className="mt-8">
                <Pagination currentPage={page} totalPages={displayPages} onPageChange={(p) => updateParams('page', String(p))} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-8"><div className="skeleton h-64 w-full rounded-2xl" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
