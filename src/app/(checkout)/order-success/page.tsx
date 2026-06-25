'use client';
import Link from 'next/link';
import { SuccessCheckmark } from '@/components/animations/SVGAnimations';
import Button from '@/components/ui/Button';

export default function OrderSuccessPage() {
  return (
    <div className="max-w-md mx-auto px-4 py-16 text-center">
      <SuccessCheckmark className="mx-auto mb-6" />
      <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Thank you for your purchase. You will receive a confirmation email shortly.</p>
      <div className="flex flex-col gap-3">
        <Link href="/dashboard/orders"><Button className="w-full">View Orders</Button></Link>
        <Link href="/shop" className="text-primary-600 font-medium text-sm hover:text-primary-700">Continue Shopping</Link>
      </div>
    </div>
  );
}
