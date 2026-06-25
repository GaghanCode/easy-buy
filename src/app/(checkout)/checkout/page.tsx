'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { shippingSchema, type ShippingSchema } from '@/lib/validations';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { toast } from '@/components/ui/Toast';
import { Lock, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ShippingSchema>({ resolver: zodResolver(shippingSchema) });

  if (items.length === 0) return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
      <h2 className="text-xl font-bold mb-2">Your cart is empty</h2>
      <Link href="/shop" className="text-primary-600 font-medium">Continue Shopping</Link>
    </div>
  );

  async function onSubmit(data: ShippingSchema) {
    if (!isAuthenticated) { toast('error', 'Please sign in to checkout'); router.push('/login'); return; }
    setIsProcessing(true);
    try {
      // Create payment intent
      const payRes = await fetch('/api/stripe/create-payment-intent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ amount: totalPrice() * 1.1 }) });
      const payData = await payRes.json();
      if (!payData.success) throw new Error(payData.error || 'Payment failed');

      // Create order (simulating payment success in test mode)
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(i => ({ product: i.product._id, name: i.product.name, price: i.product.price, quantity: i.quantity, image: i.product.images[0] || '' })),
          totalAmount: totalPrice() * 1.1,
          shippingAddress: data,
          paymentIntentId: payData.data?.clientSecret?.split('_secret')[0] || 'test',
          paymentStatus: 'paid',
        }),
      });
      const orderData = await orderRes.json();
      if (!orderData.success) throw new Error(orderData.error || 'Order failed');

      clearCart();
      toast('success', 'Order placed successfully!');
      router.push(`/order-success?id=${orderData.data._id}`);
    } catch (err) {
      toast('error', err instanceof Error ? err.message : 'Checkout failed');
    } finally {
      setIsProcessing(false);
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-8">Checkout</h1>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
              <h2 className="font-semibold mb-4">Shipping Details</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><Input label="Full Name" error={errors.fullName} {...register('fullName')} /></div>
                <div className="col-span-2"><Input label="Street Address" error={errors.street} {...register('street')} /></div>
                <Input label="City" error={errors.city} {...register('city')} />
                <Input label="State" error={errors.state} {...register('state')} />
                <Input label="ZIP Code" error={errors.zipCode} {...register('zipCode')} />
                <Input label="Country" error={errors.country} {...register('country')} />
              </div>
            </div>
            <Button type="submit" isLoading={isProcessing} icon={<Lock className="w-4 h-4" />} className="w-full">Place Order - ₹{(totalPrice() * 1.1).toFixed(2)}</Button>
          </form>
        </div>
        <div>
          <div className="sticky top-24 p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <h2 className="font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {items.map(i => (
                <div key={i.product._id} className="flex justify-between text-sm"><span className="truncate mr-2">{i.product.name} x{i.quantity}</span><span className="font-medium">₹{(i.product.price * i.quantity).toFixed(2)}</span></div>
              ))}
            </div>
            <div className="border-t border-gray-200 dark:border-gray-800 my-4" />
            <div className="space-y-1 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{totalPrice().toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className="text-emerald-500">Free</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>₹{(totalPrice() * 0.1).toFixed(2)}</span></div>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-800 my-4" />
            <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{(totalPrice() * 1.1).toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
