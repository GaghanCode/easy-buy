'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { forgotPasswordSchema, type ForgotPasswordInput } from '@/lib/validations';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { toast } from '@/components/ui/Toast';
import { ShoppingBag } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });
  async function onSubmit(data: ForgotPasswordInput) {
    await fetch('/api/auth/forgot-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    toast('success', 'If the email exists, a reset link has been sent');
  }
  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-6 text-white"><div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center"><ShoppingBag className="w-4 h-4 text-white" /></div>{APP_NAME}</Link>
        <h1 className="text-2xl font-bold text-white">Forgot password?</h1>
        <p className="text-white/60 text-sm mt-1">Enter your email to receive a reset link</p>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8 shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="Email" type="email" placeholder="you@example.com" error={errors.email} {...register('email')} />
          <Button type="submit" isLoading={isSubmitting} className="w-full">Send Reset Link</Button>
        </form>
      </div>
      <p className="text-center text-sm text-white/60 mt-6"><Link href="/login" className="text-accent-400 font-medium">Back to login</Link></p>
    </div>
  );
}
