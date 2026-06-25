'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Plus, Pencil, Trash2, Star } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';
import EmptyState from '@/components/ui/EmptyState';
import { addressSchema, type AddressSchema } from '@/lib/validations';
import { useAuthStore } from '@/stores/authStore';
import { useToastStore } from '@/components/ui/Toast';
import type { Address } from '@/types';

export default function AddressesPage() {
  const { user, setUser } = useAuthStore();
  const { addToast } = useToastStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<AddressSchema>({
    resolver: zodResolver(addressSchema) as any,
    defaultValues: {
      label: '',
      fullName: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      isDefault: false,
    },
  });

  const addresses = user?.addresses || [];

  const openNew = () => {
    setEditingIndex(null);
    reset({ label: '', fullName: '', street: '', city: '', state: '', zipCode: '', country: '', isDefault: false });
    setModalOpen(true);
  };

  const openEdit = (index: number) => {
    const addr = addresses[index];
    setEditingIndex(index);
    reset(addr);
    setModalOpen(true);
  };

  const onSubmit = async (data: AddressSchema) => {
    setSaving(true);
    try {
      const updatedAddresses = [...addresses];
      if (data.isDefault) {
        updatedAddresses.forEach((a) => (a.isDefault = false));
      }
      if (editingIndex !== null) {
        updatedAddresses[editingIndex] = { ...data, _id: updatedAddresses[editingIndex]._id };
      } else {
        updatedAddresses.push({ ...data, _id: Math.random().toString(36).slice(2) });
      }

      const res = await fetch('/api/users/' + user?._id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ addresses: updatedAddresses }),
      });
      const result = await res.json();
      if (result.success) {
        setUser(result.data);
        addToast('success', editingIndex !== null ? 'Address updated' : 'Address added');
        setModalOpen(false);
      } else {
        addToast('error', result.error || 'Failed to save address');
      }
    } catch {
      addToast('error', 'Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  const deleteAddress = async (index: number) => {
    const updatedAddresses = addresses.filter((_, i) => i !== index);
    try {
      const res = await fetch('/api/users/' + user?._id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ addresses: updatedAddresses }),
      });
      const result = await res.json();
      if (result.success) {
        setUser(result.data);
        addToast('success', 'Address deleted');
      }
    } catch {
      addToast('error', 'Failed to delete address');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Addresses</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your shipping addresses</p>
        </div>
        <Button onClick={openNew} icon={<Plus className="w-4 h-4" />}>
          Add Address
        </Button>
      </div>

      {addresses.length === 0 ? (
        <EmptyState
          type="default"
          icon={<MapPin className="w-16 h-16 text-gray-300 dark:text-gray-600" />}
          title="No addresses saved"
          description="Add a shipping address to speed up checkout."
          action={<Button onClick={openNew}>Add Address</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatePresence>
            {addresses.map((addr, index) => (
              <motion.div
                key={addr._id || index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-5 group"
              >
                {addr.isDefault && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 text-xs font-medium text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/20 px-2 py-0.5 rounded-full">
                    <Star className="w-3 h-3 fill-current" /> Default
                  </div>
                )}
                <div className="mb-3">
                  <p className="text-xs font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wider">{addr.label}</p>
                </div>
                <div className="text-sm text-gray-700 dark:text-gray-300 space-y-0.5">
                  <p className="font-medium">{addr.fullName}</p>
                  <p>{addr.street}</p>
                  <p>{addr.city}, {addr.state} {addr.zipCode}</p>
                  <p>{addr.country}</p>
                </div>
                <div className="flex gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" onClick={() => openEdit(index)} icon={<Pencil className="w-3.5 h-3.5" />}>
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => deleteAddress(index)} icon={<Trash2 className="w-3.5 h-3.5" />} className="text-red-500 hover:text-red-600">
                    Delete
                  </Button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Address Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editingIndex !== null ? 'Edit Address' : 'Add Address'}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Label (e.g. Home, Office)" error={errors.label} {...register('label')} placeholder="Home" />
          <Input label="Full Name" error={errors.fullName} {...register('fullName')} />
          <Input label="Street Address" error={errors.street} {...register('street')} />
          <div className="grid grid-cols-2 gap-4">
            <Input label="City" error={errors.city} {...register('city')} />
            <Input label="State" error={errors.state} {...register('state')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Input label="ZIP Code" error={errors.zipCode} {...register('zipCode')} />
            <Input label="Country" error={errors.country} {...register('country')} />
          </div>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input type="checkbox" {...register('isDefault')} className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
            Set as default address
          </label>
          <div className="flex gap-3 pt-2">
            <Button type="submit" isLoading={saving} className="flex-1">
              {editingIndex !== null ? 'Update Address' : 'Add Address'}
            </Button>
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
