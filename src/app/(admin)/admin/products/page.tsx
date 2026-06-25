'use client';

import { useEffect, useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Pencil, Trash2, Eye, Package } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Textarea, Select } from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import { TableSkeleton } from '@/components/ui/Skeleton';
import EmptyState from '@/components/ui/EmptyState';
import { productSchema, type ProductSchema } from '@/lib/validations';
import { useToastStore } from '@/components/ui/Toast';
import { formatCurrency } from '@/lib/helpers';
import { CATEGORIES } from '@/lib/constants';
import type { IProduct } from '@/types';

export default function AdminProductsPage() {
  const { addToast } = useToastStore();
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<IProduct | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<IProduct | null>(null);
  const [saving, setSaving] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<ProductSchema>({
    resolver: zodResolver(productSchema) as any,
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      comparePrice: undefined,
      category: '',
      stock: 0,
      featured: false,
      isActive: true,
    },
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: String(page), limit: '12' });
      if (search) params.set('search', search);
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
  }, [page, search, addToast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const openNew = () => {
    setEditingProduct(null);
    reset({ name: '', description: '', price: 0, comparePrice: undefined, category: '', stock: 0, featured: false, isActive: true });
    setModalOpen(true);
  };

  const openEdit = (product: IProduct) => {
    setEditingProduct(product);
    reset({
      name: product.name,
      description: product.description,
      price: product.price,
      comparePrice: product.comparePrice || undefined,
      category: product.category,
      stock: product.stock,
      featured: product.featured,
      isActive: product.isActive,
    });
    setModalOpen(true);
  };

  const onSubmit = async (data: ProductSchema) => {
    setSaving(true);
    try {
      const url = editingProduct ? `/api/products/${editingProduct._id}` : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (result.success) {
        addToast('success', editingProduct ? 'Product updated' : 'Product created');
        setModalOpen(false);
        fetchProducts();
      } else {
        addToast('error', result.error || 'Failed to save product');
      }
    } catch {
      addToast('error', 'Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = (product: IProduct) => {
    setDeletingProduct(product);
    setDeleteModalOpen(true);
  };

  const deleteProduct = async () => {
    if (!deletingProduct) return;
    try {
      const res = await fetch(`/api/products/${deletingProduct._id}`, { method: 'DELETE' });
      const result = await res.json();
      if (result.success) {
        addToast('success', 'Product deleted');
        setDeleteModalOpen(false);
        fetchProducts();
      } else {
        addToast('error', result.error || 'Failed to delete');
      }
    } catch {
      addToast('error', 'Something went wrong');
    }
  };

  const categoryOptions = CATEGORIES.map((c) => ({ label: c, value: c }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your product catalog</p>
        </div>
        <Button onClick={openNew} icon={<Plus className="w-4 h-4" />}>Add Product</Button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-sm focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
        />
      </div>

      {/* Table */}
      {loading ? (
        <TableSkeleton rows={8} />
      ) : products.length === 0 ? (
        <EmptyState
          type="products"
          title="No products found"
          description={search ? 'Try a different search term' : 'Add your first product to get started'}
          action={!search ? <Button onClick={openNew}>Add Product</Button> : undefined}
        />
      ) : (
        <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Product</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Category</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Price</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Stock</th>
                  <th className="text-left px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Status</th>
                  <th className="text-right px-6 py-3 font-medium text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                <AnimatePresence>
                  {products.map((product) => (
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
                              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-400">
                                <Package className="w-5 h-5" />
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium truncate max-w-[200px]">{product.name}</p>
                            {product.featured && (
                              <span className="text-xs text-primary-600 dark:text-primary-400 font-medium">Featured</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-3 text-gray-600 dark:text-gray-400">{product.category}</td>
                      <td className="px-6 py-3">
                        <div>
                          <span className="font-medium">{formatCurrency(product.price)}</span>
                          {product.comparePrice && (
                            <span className="ml-2 text-xs text-gray-400 line-through">{formatCurrency(product.comparePrice)}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-3">
                        <span className={`font-medium ${product.stock <= 5 ? 'text-red-500' : product.stock <= 20 ? 'text-amber-500' : ''}`}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          product.isActive ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                        }`}>
                          {product.isActive ? 'Active' : 'Draft'}
                        </span>
                      </td>
                      <td className="px-6 py-3">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEdit(product)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-500 hover:text-primary-600">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button onClick={() => confirmDelete(product)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-gray-500 hover:text-red-500">
                            <Trash2 className="w-4 h-4" />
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
              <span className="text-sm text-gray-500">Page {page} of {totalPages}</span>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
                <Button variant="ghost" size="sm" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Add/Edit Product Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingProduct ? 'Edit Product' : 'Add Product'} size="lg">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Product Name" error={errors.name} {...register('name')} />
          <Textarea label="Description" error={errors.description} rows={4} {...register('description')} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="Price" type="number" step="0.01" error={errors.price} {...register('price', { valueAsNumber: true })} />
            <Input label="Compare Price" type="number" step="0.01" error={errors.comparePrice} {...register('comparePrice', { valueAsNumber: true })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Select label="Category" options={categoryOptions} error={errors.category} placeholder="Select category" {...register('category')} />
            <Input label="Stock" type="number" error={errors.stock} {...register('stock', { valueAsNumber: true })} />
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" {...register('featured')} className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" {...register('isActive')} className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
              Active
            </label>
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" isLoading={saving} className="flex-1">
              {editingProduct ? 'Update Product' : 'Create Product'}
            </Button>
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} title="Delete Product" size="sm">
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Are you sure you want to delete <strong>{deletingProduct?.name}</strong>? This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <Button variant="danger" onClick={deleteProduct} className="flex-1">Delete</Button>
            <Button variant="ghost" onClick={() => setDeleteModalOpen(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
