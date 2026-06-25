import { type ReactNode } from 'react';
import { Package, ShoppingCart, Search, FileX, Heart } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  type?: 'cart' | 'orders' | 'wishlist' | 'search' | 'products' | 'default';
}

const defaultIcons: Record<string, ReactNode> = {
  cart: <ShoppingCart className="w-16 h-16 text-gray-300 dark:text-gray-600" />,
  orders: <Package className="w-16 h-16 text-gray-300 dark:text-gray-600" />,
  wishlist: <Heart className="w-16 h-16 text-gray-300 dark:text-gray-600" />,
  search: <Search className="w-16 h-16 text-gray-300 dark:text-gray-600" />,
  products: <Package className="w-16 h-16 text-gray-300 dark:text-gray-600" />,
  default: <FileX className="w-16 h-16 text-gray-300 dark:text-gray-600" />,
};

export default function EmptyState({ icon, title, description, action, type = 'default' }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4">{icon || defaultIcons[type]}</div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">{title}</h3>
      {description && <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mb-6">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
