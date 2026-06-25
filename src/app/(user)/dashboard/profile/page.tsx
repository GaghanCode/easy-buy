'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Camera, Lock, User as UserIcon } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { profileSchema, changePasswordSchema, type ProfileSchema } from '@/lib/validations';
import { useAuthStore } from '@/stores/authStore';
import { useToastStore } from '@/components/ui/Toast';
import { getInitials } from '@/lib/helpers';

type ChangePasswordForm = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
};

export default function ProfilePage() {
  const { user, setUser } = useAuthStore();
  const { addToast } = useToastStore();
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ProfileSchema>({
    resolver: zodResolver(profileSchema) as any,
    defaultValues: { name: '', email: '' },
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    formState: { errors: passwordErrors },
    reset: resetPassword,
  } = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema) as any,
  });

  useEffect(() => {
    if (user) reset({ name: user.name, email: user.email });
  }, [user, reset]);

  const onSubmitProfile = async (data: ProfileSchema) => {
    setSaving(true);
    try {
      const res = await fetch('/api/users/' + user?._id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email }),
      });
      const result = await res.json();
      if (result.success) {
        setUser(result.data);
        addToast('success', 'Profile updated successfully');
      } else {
        addToast('error', result.error || 'Failed to update profile');
      }
    } catch {
      addToast('error', 'Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  const onSubmitPassword = async (data: ChangePasswordForm) => {
    setChangingPassword(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword: data.currentPassword, newPassword: data.newPassword }),
      });
      const result = await res.json();
      if (result.success) {
        addToast('success', 'Password changed successfully');
        resetPassword();
      } else {
        addToast('error', result.error || 'Failed to change password');
      }
    } catch {
      addToast('error', 'Something went wrong');
    } finally {
      setChangingPassword(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Profile Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Manage your account settings</p>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-400 to-accent-500 flex items-center justify-center text-white text-2xl font-bold">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full rounded-full object-cover" />
            ) : (
              getInitials(user?.name || 'U')
            )}
          </div>
          <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary-600 text-white flex items-center justify-center hover:bg-primary-700 transition-colors shadow-lg">
            <Camera className="w-3.5 h-3.5" />
          </button>
        </div>
        <div>
          <p className="font-semibold">{user?.name}</p>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl w-fit">
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'profile' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary-600' : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          <UserIcon className="w-4 h-4" /> Profile
        </button>
        <button
          onClick={() => setActiveTab('password')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'password' ? 'bg-white dark:bg-gray-700 shadow-sm text-primary-600' : 'text-gray-600 dark:text-gray-400'
          }`}
        >
          <Lock className="w-4 h-4" /> Password
        </button>
      </div>

      {/* Profile Form */}
      {activeTab === 'profile' && (
        <form onSubmit={handleSubmit(onSubmitProfile)} className="space-y-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <Input label="Full Name" error={errors.name} {...register('name')} />
          <Input label="Email" type="email" error={errors.email} {...register('email')} />
          <div className="pt-2">
            <Button type="submit" isLoading={saving}>Save Changes</Button>
          </div>
        </form>
      )}

      {/* Password Form */}
      {activeTab === 'password' && (
        <form onSubmit={handleSubmitPassword(onSubmitPassword)} className="space-y-4 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 p-6">
          <Input label="Current Password" type="password" error={passwordErrors.currentPassword} {...registerPassword('currentPassword')} />
          <Input label="New Password" type="password" error={passwordErrors.newPassword} {...registerPassword('newPassword')} />
          <Input label="Confirm New Password" type="password" error={passwordErrors.confirmNewPassword} {...registerPassword('confirmNewPassword')} />
          <div className="pt-2">
            <Button type="submit" isLoading={changingPassword}>Change Password</Button>
          </div>
        </form>
      )}
    </div>
  );
}
