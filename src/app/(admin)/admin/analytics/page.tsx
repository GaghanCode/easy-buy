'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, ShoppingBag, Users } from 'lucide-react';
import { CardSkeleton } from '@/components/ui/Skeleton';
import { AnimatedCounter } from '@/components/animations/MotionComponents';
import { AnalyticsIllustration } from '@/components/animations/SVGAnimations';
import { formatCurrency } from '@/lib/helpers';

interface MonthlyData {
  _id: string;
  revenue: number;
  orders: number;
}

interface TopProduct {
  _id: string;
  totalSold: number;
  revenue: number;
}

interface Stats {
  totalRevenue: number;
  totalOrders: number;
  totalUsers: number;
  totalProducts: number;
}

export default function AdminAnalyticsPage() {
  const [stats, setStats] = useState<Stats>({ totalRevenue: 0, totalOrders: 0, totalUsers: 0, totalProducts: 0 });
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics')
      .then((r) => r.json())
      .then((data) => {
        if (data.success) {
          setStats(data.data.stats);
          setMonthlyData(data.data.monthlyRevenue || []);
          setTopProducts(data.data.topProducts || []);
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}
        </div>
      </div>
    );
  }

  const maxRevenue = Math.max(...monthlyData.map((m) => m.revenue), 1);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Track your store performance</p>
        </div>
        <div className="hidden lg:block w-24 h-24">
          <AnalyticsIllustration />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: stats.totalRevenue, icon: DollarSign, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30', prefix: '$' },
          { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
          { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'text-violet-600 bg-violet-100 dark:bg-violet-900/30' },
          { label: 'Active Products', value: stats.totalProducts, icon: TrendingUp, color: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30' },
        ].map((card, index) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.color}`}>
              <card.icon className="w-5 h-5" />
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
        {/* Revenue Chart (Bar visualization) */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="font-semibold mb-6">Monthly Revenue</h2>
          {monthlyData.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-gray-500">No data available</div>
          ) : (
            <div className="space-y-3">
              {monthlyData.map((month, index) => (
                <motion.div
                  key={month._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-xs text-gray-500 w-16 flex-shrink-0">{month._id}</span>
                  <div className="flex-1 h-8 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(month.revenue / maxRevenue) * 100}%` }}
                      transition={{ duration: 0.8, delay: index * 0.05 }}
                      className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg"
                    />
                    <span className="absolute inset-y-0 left-3 flex items-center text-xs font-medium text-white drop-shadow">
                      {month.revenue > 0 ? formatCurrency(month.revenue) : ''}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 w-12 text-right">{month.orders} orders</span>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Top Products */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="font-semibold mb-4">Top Products</h2>
          {topProducts.length === 0 ? (
            <div className="h-64 flex items-center justify-center text-gray-500">No data available</div>
          ) : (
            <div className="space-y-4">
              {topProducts.map((product, index) => {
                const maxProductRevenue = Math.max(...topProducts.map((p) => p.revenue), 1);
                return (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-[10px] font-bold text-primary-600">
                          {index + 1}
                        </span>
                        <span className="text-sm font-medium truncate max-w-[140px]">{product._id}</span>
                      </div>
                      <span className="text-sm font-semibold">{formatCurrency(product.revenue)}</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(product.revenue / maxProductRevenue) * 100}%` }}
                        transition={{ duration: 0.8, delay: index * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{product.totalSold} units sold</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
