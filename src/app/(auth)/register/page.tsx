'use client';

import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterSchema } from '@/lib/validations';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuthStore } from '@/stores/authStore';
import { toast } from '@/components/ui/Toast';
import { useRouter } from 'next/navigation';
import { ShoppingBag } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export default function RegisterPage() {
  const router = useRouter();
  const { setUser } = useAuthStore();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterSchema) {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, password: data.password }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || json.message || 'Registration failed');
      }
      setUser(json.data);
      toast('success', `Welcome, ${json.data.name}! Your account has been created.`);
      router.push('/');
    } catch (err) {
      toast('error', err instanceof Error ? err.message : 'Registration failed. Please try again.');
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
        <h1 className="text-2xl font-bold text-white">Create account</h1>
        <p className="text-white/60 text-sm mt-1">Join us and start shopping today</p>
      </div>
      <div className="bg-white dark:bg-surface-800 rounded-2xl border border-gray-200 dark:border-white/5 p-8 shadow-2xl shadow-black/5 dark:shadow-black/30 backdrop-blur-sm">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Full Name" placeholder="John Doe" error={errors.name} {...register('name')} />
          <Input label="Email" type="email" placeholder="you@example.com" error={errors.email} {...register('email')} />
          <Input label="Password" type="password" placeholder="Min 6 characters" error={errors.password} {...register('password')} />
          <Input label="Confirm Password" type="password" placeholder="Repeat password" error={errors.confirmPassword} {...register('confirmPassword')} />
          <Button type="submit" isLoading={isSubmitting} className="w-full">Create Account</Button>
        </form>
      </div>
      <p className="text-center text-sm text-white/60 mt-6">
        Already have an account? <Link href="/login" className="text-accent-400 font-medium hover:text-accent-300">Sign in</Link>
      </p>
    </div>
  );
}
