export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'EasyBuy';
export const CONTACT_PHONE = '+91 8892924298';
export const CONTACT_EMAIL = 'support@easybuy.com';

export const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Accessories',
  'Home & Garden',
  'Sports',
  'Books',
] as const;

export const ORDER_STATUSES = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
] as const;

export const PAYMENT_STATUSES = [
  'pending',
  'paid',
  'failed',
  'refunded',
] as const;

export const SORT_OPTIONS = [
  { label: 'Newest', value: '-createdAt' },
  { label: 'Price: Low to High', value: 'price' },
  { label: 'Price: High to Low', value: '-price' },
  { label: 'Rating', value: '-rating' },
  { label: 'Name A-Z', value: 'name' },
] as const;

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Shop', href: '/shop' },
] as const;

export const ADMIN_NAV_LINKS = [
  { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
  { label: 'Products', href: '/admin/products', icon: 'Package' },
  { label: 'Inventory', href: '/admin/inventory', icon: 'Archive' },
  { label: 'Orders', href: '/admin/orders', icon: 'ShoppingBag' },
  { label: 'Users', href: '/admin/users', icon: 'Users' },
  { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
  { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
] as const;

export const USER_NAV_LINKS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Orders', href: '/dashboard/orders', icon: 'ShoppingBag' },
  { label: 'Profile', href: '/dashboard/profile', icon: 'User' },
  { label: 'Addresses', href: '/dashboard/addresses', icon: 'MapPin' },
] as const;
