'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/stores/cartStore';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCartStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-luxury-950/50 dark:bg-black/60 backdrop-blur-sm z-50"
            onClick={closeCart}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220, mass: 0.8 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-surface-900 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-luxury-200/60 dark:border-white/5">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-accent-50 dark:bg-accent-500/10">
                  <ShoppingBag className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                </div>
                <h2 className="text-lg font-semibold">Cart</h2>
                <span className="px-2 py-0.5 text-xs font-bold bg-luxury-100 dark:bg-white/10 rounded-full text-luxury-600 dark:text-luxury-400">
                  {items.length}
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05, rotate: 90 }}
                whileTap={{ scale: 0.95 }}
                onClick={closeCart}
                className="p-2 rounded-xl hover:bg-luxury-100 dark:hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center h-full text-center"
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <ShoppingBag className="w-16 h-16 text-luxury-300 dark:text-luxury-600 mb-4" />
                  </motion.div>
                  <p className="text-luxury-500 dark:text-luxury-400 mb-4 font-medium">Your cart is empty</p>
                  <Link
                    href="/shop"
                    onClick={closeCart}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-luxury-900 dark:bg-white text-white dark:text-luxury-900 rounded-xl font-medium hover:bg-luxury-800 dark:hover:bg-luxury-100 transition-colors text-sm cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    Continue Shopping
                  </Link>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  <AnimatePresence mode="popLayout">
                    {items.map((item, index) => (
                      <motion.div
                        key={item.product._id}
                        layout
                        initial={{ opacity: 0, x: 30, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -30, scale: 0.9, height: 0, marginBottom: 0, padding: 0 }}
                        transition={{
                          type: 'spring',
                          damping: 25,
                          stiffness: 200,
                          delay: index * 0.05,
                        }}
                        className="flex gap-4 p-3 rounded-2xl bg-luxury-50 dark:bg-white/5 border border-luxury-200/40 dark:border-white/5"
                      >
                        <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-luxury-200 dark:bg-surface-700 flex-shrink-0">
                          {item.product.images[0] ? (
                            <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <ShoppingBag className="w-6 h-6 text-luxury-400" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium truncate text-luxury-900 dark:text-luxury-100">{item.product.name}</h3>
                          <p className="text-sm text-accent-600 dark:text-accent-400 font-semibold mt-0.5">
                            ₹{(item.product.price * item.quantity).toFixed(2)}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.product._id, item.quantity - 1)}
                              className="w-7 h-7 rounded-lg bg-white dark:bg-surface-700 border border-luxury-200 dark:border-white/10 flex items-center justify-center hover:bg-luxury-50 dark:hover:bg-surface-700 transition-colors cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </motion.button>
                            <motion.span
                              key={item.quantity}
                              initial={{ scale: 1.2 }}
                              animate={{ scale: 1 }}
                              className="text-sm font-semibold w-6 text-center"
                            >
                              {item.quantity}
                            </motion.span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.product._id, item.quantity + 1)}
                              className="w-7 h-7 rounded-lg bg-white dark:bg-surface-700 border border-luxury-200 dark:border-white/10 flex items-center justify-center hover:bg-luxury-50 dark:hover:bg-surface-700 transition-colors cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => removeItem(item.product._id)}
                              className="ml-auto text-red-500 hover:text-red-600 text-xs font-medium cursor-pointer"
                            >
                              Remove
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="px-6 py-5 border-t border-luxury-200/60 dark:border-white/5 space-y-4 bg-white/50 dark:bg-surface-900/50 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-luxury-500">Subtotal</span>
                  <motion.span
                    key={totalPrice()}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-xl font-bold text-luxury-900 dark:text-luxury-100"
                  >
                    ₹{totalPrice().toFixed(2)}
                  </motion.span>
                </div>
                <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                  <Link
                    href="/checkout"
                    onClick={closeCart}
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-luxury-900 dark:bg-white text-white dark:text-luxury-900 rounded-2xl font-semibold hover:bg-luxury-800 dark:hover:bg-luxury-100 transition-all shadow-lg shadow-luxury-900/10 dark:shadow-white/5 cursor-pointer"
                  >
                    Checkout <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="block text-center text-sm text-luxury-500 hover:text-accent-600 dark:hover:text-accent-400 transition-colors cursor-pointer"
                >
                  View Full Cart
                </Link>
              </motion.div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
