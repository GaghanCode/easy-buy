'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ShoppingBag, Users, Package, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { StatusBadge } from '@/components/ui/Badge';
import { CardSkeleton } from '@/components/ui/Skeleton';
import { AnalyticsIllustration } from '@/components/animations/SVGAnimations';
import { AnimatedCounter } from '@/components/animations/MotionComponents';
import { formatCurrency } from '@/lib/helpers';
import type { IOrder } from '@/types';

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
}

interface TopProduct {
  _id: string;
  totalSold: number;
  revenue: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ totalRevenue: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0 });
  const [recentOrders, setRecentOrders] = useState<IOrder[]>([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/analytics').then((r) => r.json()),
      fetch('/api/orders?limit=5').then((r) => r.json()),
    ])
      .then(([analytics, orders]) => {
        if (analytics.success) {
          setStats(analytics.data.stats);
          setTopProducts(analytics.data.topProducts || []);
        }
        if (orders.success) setRecentOrders(orders.data || []);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const kpiCards = [
    { label: 'Total Revenue', value: stats.totalRevenue, icon: DollarSign, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30', prefix: '$', growth: 12.5 },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30', growth: 8.2 },
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-violet-600 bg-violet-100 dark:bg-violet-900/30', growth: 15.3 },
    { label: 'Products', value: stats.totalProducts, icon: Package, color: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30', growth: -2.1 },
  ];

  if (loading) {
    return (
      <div className="space-y-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Welcome back! Here&apos;s your store overview</p>
        </div>
        <div className="hidden lg:block w-24 h-24">
          <AnalyticsIllustration />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium ${card.growth >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                {card.growth >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(card.growth)}%
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">{card.label}</p>
            <p className="text-2xl font-bold mt-0.5">
              {card.prefix === '$' ? '$' : ''}
              <AnimatedCounter value={card.value} duration={1.5} />
            </p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-semibold">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-primary-600 flex items-center gap-1 hover:gap-2 transition-all">
              View All <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {recentOrders.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No orders yet</div>
            ) : (
              recentOrders.map((order) => (
                <div key={order._id} className="flex items-center justify-between px-6 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <div>
                    <p className="text-sm font-medium">#{order._id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-gray-500">{order.items.length} items</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={order.orderStatus} />
                    <span className="font-semibold text-sm">{formatCurrency(order.totalAmount)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="font-semibold">Top Products</h2>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-700">
            {topProducts.length === 0 ? (
              <div className="p-8 text-center text-gray-500">No data yet</div>
            ) : (
              topProducts.map((product, index) => (
                <div key={index} className="flex items-center gap-3 px-6 py-3">
                  <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-sm font-bold text-primary-600">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product._id}</p>
                    <p className="text-xs text-gray-500">{product.totalSold} sold</p>
                  </div>
                  <span className="text-sm font-semibold">{formatCurrency(product.revenue)}</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
