'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import Button from '@/components/ui/Button';
import EmptyState from '@/components/ui/EmptyState';

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, clearCart } = useCartStore();

  if (items.length === 0) return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <EmptyState type="cart" title="Your cart is empty" description="Looks like you haven't added anything yet." action={<Link href="/shop"><Button>Start Shopping</Button></Link>} />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Shopping Cart ({items.length})</h1>
        <button onClick={clearCart} className="text-sm text-red-500 hover:text-red-600 font-medium">Clear All</button>
      </div>
      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={item.product._id} className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
              <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 flex-shrink-0">
                {item.product.images[0] ? <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" /> : <div className="w-full h-full flex items-center justify-center"><ShoppingBag className="w-8 h-8 text-gray-300" /></div>}
              </div>
              <div className="flex-1 min-w-0">
                <Link href={`/product/${item.product._id}`} className="font-medium hover:text-primary-600 transition-colors">{item.product.name}</Link>
                <p className="text-sm text-gray-500">{item.product.category}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                    <button onClick={() => updateQuantity(item.product._id, item.quantity - 1)} className="p-1.5 hover:bg-gray-50 dark:hover:bg-gray-800"><Minus className="w-3 h-3" /></button>
                    <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product._id, item.quantity + 1)} className="p-1.5 hover:bg-gray-50 dark:hover:bg-gray-800"><Plus className="w-3 h-3" /></button>
                  </div>
                  <span className="font-bold text-primary-600 dark:text-primary-400">₹{(item.product.price * item.quantity).toFixed(2)}</span>
                  <button onClick={() => removeItem(item.product._id)} className="text-red-500 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="lg:col-span-1">
          <div className="sticky top-24 p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <h2 className="font-semibold mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{totalPrice().toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span className="text-emerald-500">Free</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tax</span><span>₹{(totalPrice() * 0.1).toFixed(2)}</span></div>
            </div>
            <div className="border-t border-gray-200 dark:border-gray-800 my-4" />
            <div className="flex justify-between font-bold text-lg mb-6"><span>Total</span><span>₹{(totalPrice() * 1.1).toFixed(2)}</span></div>
            <Link href="/checkout"><Button className="w-full" icon={<ArrowRight className="w-4 h-4" />}>Proceed to Checkout</Button></Link>
            <Link href="/shop" className="block text-center text-sm text-gray-500 mt-4 hover:text-primary-600">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
