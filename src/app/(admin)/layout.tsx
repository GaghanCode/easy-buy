'use client';

import AdminSidebar from '@/components/layout/AdminSidebar';
import { ToastContainer } from '@/components/ui/Toast';
import { useUIStore } from '@/stores/uiStore';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <AdminSidebar />
      <main className={`transition-all duration-200 ${sidebarOpen ? 'ml-[260px]' : 'ml-[72px]'}`}>
        <div className="p-6 lg:p-8">{children}</div>
      </main>
      <ToastContainer />
    </div>
  );
}
