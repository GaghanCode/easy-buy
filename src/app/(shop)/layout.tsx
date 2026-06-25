import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';
import { ToastContainer } from '@/components/ui/Toast';
import { ScrollProgress } from '@/components/animations/MotionComponents';

export const metadata: Metadata = {
  title: {
    default: 'StoreCraft - Premium E-Commerce',
    template: '%s | StoreCraft',
  },
  description: 'Discover premium products with the best deals on electronics, clothing, accessories, and more.',
  keywords: ['e-commerce', 'shop', 'products', 'online shopping', 'deals'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'StoreCraft',
    title: 'StoreCraft - Premium E-Commerce',
    description: 'Discover premium products with the best deals.',
  },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <CartDrawer />
      <ToastContainer />
    </>
  );
}
