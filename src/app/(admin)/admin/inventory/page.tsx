'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Search,
  Minus,
  Plus,
  AlertTriangle,
  CheckCircle,
  Save,
  X,
  TrendingDown,
  Archive,
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import { TableSkeleton } from '@/components/ui/Skeleton';
import EmptyState from '@/components/ui/EmptyState';
import { useToastStore } from '@/components/ui/Toast';
import { formatCurrency } from '@/lib/helpers';
import { CATEGORIES } from '@/lib/constants';
import type { IProduct } from '@/types';

type StockFilter = 'all' | 'low' | 'out' | 'in';

export default function AdminInventoryPage() {
  const { addToast } = useToastStore();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stockFilter, setStockFilter] = useState<StockFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [editingProduct, setEditingProduct] = useState<IProduct | null>(null);
  const [newStock, setNewStock] = useState(0);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20' });
      if (search) params.set('search', search);
      if (categoryFilter) params.set('category', categoryFilter);
      const res = await fetch(`/api/products?${params}`);
      const data = await res.json();
      if (data.success) {
        setProducts(data.data || []);
        setTotalPages(data.pages || 1);
      }
    } catch {
      addToast('error', 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  }, [page, search, categoryFilter, addToast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = products.filter((p) => {
    if (stockFilter === 'low') return p.stock > 0 && p.stock <= 10;
    if (stockFilter === 'out') return p.stock === 0;
    if (stockFilter === 'in') return p.stock > 10;
    return true;
  });

  const openStockEdit = (product: IProduct) => {
    setEditingProduct(product);
    setNewStock(product.stock);
  };

  const adjustStock = async (productId: string, adjustment: number) => {
    const product = products.find((p) => p._id === productId);
    if (!product) return;
    const updatedStock = Math.max(0, product.stock + adjustment);
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: updatedStock }),
      });
      const result = await res.json();
      if (result.success) {
        addToast('success', `Stock updated: ${product.name} → ${updatedStock}`);
        fetchProducts();
      } else {
        addToast('error', result.error || 'Failed to update stock');
      }
    } catch {
      addToast('error', 'Failed to update stock');
    }
  };

  const saveStock = async () => {
    if (!editingProduct) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/products/${editingProduct._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stock: newStock }),
      });
      const result = await res.json();
      if (result.success) {
        addToast('success', `Stock set to ${newStock} for ${editingProduct.name}`);
        setEditingProduct(null);
        fetchProducts();
      } else {
        addToast('error', result.error || 'Failed to update stock');
      }
    } catch {
      addToast('error', 'Failed to update stock');
    } finally {
      setSaving(false);
    }
  };

  const getStockBadge = (stock: number) => {
    if (stock === 0)
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
          <X className="w-3 h-3" /> Out of Stock
        </span>
      );
    if (stock <= 10)
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
          <AlertTriangle className="w-3 h-3" /> Low Stock
        </span>
      );
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400">
        <CheckCircle className="w-3 h-3" /> In Stock
      </span>
    );
  };

  const stats = {
    total: products.length,
    inStock: products.filter((p) => p.stock > 10).length,
    lowStock: products.filter((p) => p.stock > 0 && p.stock <= 10).length,
    outOfStock: products.filter((p) => p.stock === 0).length,
  };

  const stockFilters: { key: StockFilter; label: string; count: number; color: string }[] = [
    { key: 'all', label: 'All', count: stats.total, color: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300' },
    { key: 'in', label: 'In Stock', count: stats.inStock, color: 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400' },
    { key: 'low', label: 'Low Stock', count: stats.lowStock, color: 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' },
    { key: 'out', label: 'Out of Stock', count: stats.outOfStock, color: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Archive className="w-6 h-6" />
          Inventory Management
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
          Monitor stock levels and manage product inventory
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Package className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Products</p>
              <p className="text-xl font-bold">{stats.total}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">In Stock</p>
              <p className="text-xl font-bold">{stats.inStock}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Low Stock</p>
              <p className="text-xl font-bold">{stats.lowStock}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Out of Stock</p>
              <p className="text-xl font-bold">{stats.outOfStock}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {stockFilters.map((f) => (
            <button
              key={f.key}
              onClick={() => setStockFilter(f.key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                stockFilter === f.key
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                  : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              {f.label} ({f.count})
            </button>
          ))}
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          className="px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20"
        >
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Inventory Table */}
      {loading ? (
        <TableSkeleton rows={8} />
      ) : filteredProducts.length === 0 ? (
        <EmptyState
          type="products"
          title="No products found"
          description="No products match your current filters"
        />
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                    Product
                  </th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                    Category
                  </th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                    Price
                  </th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                    Stock Level
                  </th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                    Status
                  </th>
                  <th className="text-right px-6 py-3 font-medium text-gray-500 dark:text-gray-400">
                    Quick Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                <AnimatePresence>
                  {filteredProducts.map((product) => (
                    <motion.tr
                      key={product._id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-gray-700 overflow-hidden flex-shrink-0">
                            {product.images?.[0] ? (
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-400">
                                <Package className="w-5 h-5" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate max-w-[200px]">{product.name}</p>
                            <p className="text-xs text-gray-500">ID: {product._id.slice(-8)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-gray-600 dark:text-gray-400">
                        {product.category}
                      </td>
                      <td className="px-6 py-3 font-medium">{formatCurrency(product.price)}</td>
                      <td className="px-6 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                product.stock === 0
                                  ? 'bg-red-500'
                                  : product.stock <= 10
                                    ? 'bg-amber-500'
                                    : 'bg-emerald-500'
                              }`}
                              style={{
                                width: `${Math.min(100, (product.stock / 100) * 100)}%`,
                              }}
                            />
                          </div>
                          <span className="font-bold tabular-nums min-w-[3ch] text-right">
                            {product.stock}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-3">{getStockBadge(product.stock)}</td>
                      <td className="px-6 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => adjustStock(product._id, -1)}
                            disabled={product.stock === 0}
                            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-gray-500 hover:text-red-600 disabled:opacity-30 disabled:cursor-not-allowed"
                            title="Decrease stock by 1"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => adjustStock(product._id, 1)}
                            className="p-1.5 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors text-gray-500 hover:text-emerald-600"
                            title="Increase stock by 1"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openStockEdit(product)}
                            className="p-1.5 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors text-gray-500 hover:text-primary-600"
                            title="Set exact stock level"
                          >
                            <Save className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-3 border-t border-gray-200 dark:border-gray-700">
              <span className="text-sm text-gray-500">
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                >
                  Previous
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Set Stock Modal */}
      <Modal
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        title={editingProduct ? `Set Stock: ${editingProduct.name}` : ''}
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-900">
            {editingProduct?.images?.[0] && (
              <img
                src={editingProduct.images[0]}
                alt={editingProduct.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
            )}
            <div>
              <p className="font-semibold">{editingProduct?.name}</p>
              <p className="text-sm text-gray-500">
                Current stock:{' '}
                <span className="font-bold">{editingProduct?.stock}</span>
              </p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5">New Stock Level</label>
            <input
              type="number"
              min="0"
              value={newStock}
              onChange={(e) => setNewStock(Math.max(0, Number(e.target.value)))}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 text-center text-xl font-bold"
            />
          </div>

          <div className="flex gap-2">
            {[0, 10, 25, 50, 100].map((val) => (
              <button
                key={val}
                onClick={() => setNewStock(val)}
                className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors border ${
                  newStock === val
                    ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                    : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                {val}
              </button>
            ))}
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="button" onClick={saveStock} isLoading={saving} className="flex-1">
              Update Stock
            </Button>
            <Button variant="ghost" onClick={() => setEditingProduct(null)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
