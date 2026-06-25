'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { resetPasswordSchema, type ResetPasswordInput } from '@/lib/validations';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { toast } from '@/components/ui/Toast';
import { ShoppingBag } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';

export default function ResetPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ResetPasswordInput>({ resolver: zodResolver(resetPasswordSchema) });
  async function onSubmit() { toast('success', 'Password reset successfully'); }
  return (
    <div className="w-full max-w-md">
      <div className="text-center mb-8">
        <Link href="/" className="inline-flex items-center gap-2 font-bold text-xl mb-6 text-white"><div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center"><ShoppingBag className="w-4 h-4 text-white" /></div>{APP_NAME}</Link>
        <h1 className="text-2xl font-bold text-white">Reset Password</h1>
      </div>
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-8 shadow-xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input label="New Password" type="password" error={errors.password} {...register('password')} />
          <Input label="Confirm Password" type="password" error={errors.confirmPassword} {...register('confirmPassword')} />
          <Button type="submit" isLoading={isSubmitting} className="w-full">Reset Password</Button>
        </form>
      </div>
    </div>
  );
}
