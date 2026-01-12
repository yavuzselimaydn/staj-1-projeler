import { useEffect, useSyncExternalStore } from 'react';
import { BrowserRouter } from 'react-router-dom';
import ScrollToTop from '@/components/common/ScrollToTop';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Toaster } from '@/components/ui/toaster';
import { applyThemeClass, createSystemThemeListener, resolveTheme } from '@/lib/theme';
import { AppRoutes } from '@/routes';
import { useAppSelector } from '@/store/hooks';

const subscribeToSystemTheme = (onChange: () => void) => {
  const unsubscribe = createSystemThemeListener('system', onChange);
  return unsubscribe ?? (() => undefined);
};

const getSystemTheme = () => resolveTheme('system');


function App() {
  const { mode } = useAppSelector((state) => state.theme);
  const systemTheme: 'light' | 'dark' = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme, () => 'light');
  const resolvedTheme = mode === 'system' ? systemTheme : mode;
  const toasterTheme: 'light' | 'dark' | 'system' = mode === 'system' ? 'system' : resolvedTheme;

  useEffect(() => {
    applyThemeClass(mode);
  }, [mode, systemTheme]);

  return (
    <BrowserRouter>
      <Toaster richColors expand theme={toasterTheme} />
      <ScrollToTop />
      <div className="min-h-screen bg-white dark:bg-slate-900 text-gray-900 dark:text-white transition-colors duration-300">
        <Navbar />
        <main >
            <AppRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
