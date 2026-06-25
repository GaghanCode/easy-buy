'use client';

import { useEffect, useState, useCallback, type ReactNode } from 'react';
import { useUIStore } from '@/stores/uiStore';
import { useAuthStore } from '@/stores/authStore';
import SplashLanding from '@/components/SplashLanding';

function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useUIStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  return <>{children}</>;
}

function AuthProvider({ children }: { children: ReactNode }) {
  const { setUser, setLoading } = useAuthStore();

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.data) {
            setUser(data.data);
            return;
          }
        }
        setUser(null);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, [setUser, setLoading]);

  return <>{children}</>;
}

function SplashProvider({ children }: { children: ReactNode }) {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    // Show splash only once per browser session
    const visited = sessionStorage.getItem('splash-shown');
    if (!visited) {
      setShowSplash(true);
      sessionStorage.setItem('splash-shown', 'true');
    }
  }, []);

  const handleDismiss = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <>
      {children}
      {showSplash && <SplashLanding onDismiss={handleDismiss} />}
    </>
  );
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SplashProvider>{children}</SplashProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
