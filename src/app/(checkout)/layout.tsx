import Header from '@/components/layout/Header';
import { ToastContainer } from '@/components/ui/Toast';

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-900">{children}</main>
      <ToastContainer />
    </>
  );
}
