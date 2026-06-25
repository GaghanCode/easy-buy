'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { ShoppingBag, Heart, Package, DollarSign } from 'lucide-react';
import { StatusBadge } from '@/components/ui/Badge';
import Link from 'next/link';
import type { IOrder } from '@/types';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<IOrder[]>([]);

  useEffect(() => {
    fetch('/api/orders?limit=5').then(r => r.json()).then(d => { if (d.success) setOrders(d.data || []); }).catch(() => {});
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0] || 'User'}!</h1>
        <p className="text-gray-500 text-sm mt-1">Here&apos;s an overview of your account</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: ShoppingBag, label: 'Total Orders', value: orders.length, color: 'text-primary-600 bg-primary-100 dark:bg-primary-900/30' },
          { icon: Package, label: 'In Transit', value: orders.filter(o => o.orderStatus === 'shipped').length, color: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30' },
          { icon: DollarSign, label: 'Total Spent', value: `₹${orders.reduce((s, o) => s + o.totalAmount, 0).toFixed(0)}`, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30' },
          { icon: Heart, label: 'Wishlist', value: '—', color: 'text-red-600 bg-red-100 dark:bg-red-900/30' },
        ].map((stat, i) => (
          <div key={i} className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color} mb-3`}><stat.icon className="w-5 h-5" /></div>
            <p className="text-sm text-gray-500">{stat.label}</p>
            <p className="text-xl font-bold mt-0.5">{stat.value}</p>
          </div>
        ))}
      </div>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Orders</h2>
          <Link href="/dashboard/orders" className="text-sm text-primary-600 font-medium">View All</Link>
        </div>
        {orders.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <p className="text-gray-500">No orders yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 5).map(order => (
              <div key={order._id} className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <div>
                  <p className="text-sm font-medium">#{order._id.slice(-8).toUpperCase()}</p>
                  <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={order.orderStatus} />
                  <span className="font-semibold text-sm">₹{order.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
