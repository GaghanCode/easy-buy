import { ToastContainer } from '@/components/ui/Toast';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Professional gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 dark:from-surface-950 dark:via-indigo-950 dark:to-surface-950" />
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/20 blur-xl" />
        <div className="absolute -bottom-40 -left-40 w-[300px] h-[300px] rounded-full bg-gradient-to-br from-blue-500/30 to-indigo-500/20 blur-xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-accent-500/10 to-primary-500/10 blur-xl" />
        {/* Mesh pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>
      <div className="relative z-10 w-full">
        {children}
      </div>
      <ToastContainer />
    </div>
  );
}
