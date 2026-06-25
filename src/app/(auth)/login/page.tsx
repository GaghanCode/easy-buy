'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginSchema } from '@/lib/validations';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuthStore } from '@/stores/authStore';
import { toast } from '@/components/ui/Toast';
import { useRouter } from 'next/navigation';
import { ShoppingBag } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export default function LoginPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginSchema) {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || json.message || 'Login failed');
      }
      setUser(json.data);
      toast('success', `Welcome back, ${json.data.name}!`);
      router.push('/');
    } catch (err) {
      toast('error', err instanceof Error ? err.message : 'Login failed. Please try again.');
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2.5 font-bold text-xl mb-6 text-white">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
            <ShoppingBag className="w-4 h-4 text-white" />
          </div>
          {APP_NAME}
        </Link>
        <h1 className="text-2xl font-bold text-white">Welcome back</h1>
        <p className="text-white/60 text-sm mt-1">Sign in to your account to continue</p>
      </div>
      <div className="bg-white dark:bg-surface-800 rounded-2xl border border-gray-200 dark:border-white/5 p-8 shadow-2xl shadow-black/5 dark:shadow-black/30 backdrop-blur-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Email" type="email" placeholder="you@example.com" error={errors.email} {...register('email')} />
          <Input label="Password" type="password" placeholder="Enter your password" error={errors.password} {...register('password')} />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600" /> Remember me
            </label>
            <Link href="/forgot-password" className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700">Forgot password?</Link>
          </div>
          <Button type="submit" isLoading={isSubmitting} className="w-full">Sign In</Button>
        </form>
        <div className="mt-4 p-3 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
          <p className="text-xs text-gray-500 dark:text-gray-500 text-center">
            Demo: <span className="font-mono text-gray-700 dark:text-gray-300">admin@store.com</span> / <span className="font-mono text-gray-700 dark:text-gray-300">admin123</span>
          </p>
        </div>
      </div>
      <p className="text-center text-sm text-white/60 mt-6">
        Don&apos;t have an account? <Link href="/register" className="text-accent-400 font-medium hover:text-accent-300">Sign up</Link>
      </p>
    </div>
  );
}
