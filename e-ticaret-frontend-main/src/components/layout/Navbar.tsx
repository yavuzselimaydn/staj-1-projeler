import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Moon, ShoppingCart, Sun, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { NAV_LINKS } from '@/constants/navigation';
import { ROUTE_PATHS } from '@/constants/routes';
import { resolveTheme } from '@/lib/theme';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleTheme } from '@/store/slices/themeSlice';

export const Navbar = () => {
  
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { mode } = useAppSelector((state) => state.theme);
  const { user } = useAppSelector((state) => state.auth);
  const { items: cartItems } = useAppSelector((state) => state.cart);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const resolvedTheme = resolveTheme(mode);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <TooltipProvider>
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-[#0F172A]/80 border-b border-gray-200/50 dark:border-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer group">
            <div className="w-9 h-9 bg-linear-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">S</div>
            <span className="text-xl font-bold tracking-tight group-hover:text-indigo-600 dark:group-hover:text-white transition-colors">SaaSify</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center justify-center gap-1 p-1 rounded-full bg-gray-100/50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700/50">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                    active
                      ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200/50 dark:hover:bg-slate-700/50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={() => dispatch(toggleTheme())}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition-all"
                  aria-label="Tema değiştir"
                >
                  {resolvedTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">
                {resolvedTheme === 'dark' ? 'Açık tema' : 'Karanlık tema'}
              </TooltipContent>
            </Tooltip>

            {user && (
              <Link
                to={ROUTE_PATHS.cart}
                className="relative cursor-pointer w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition-all"
              >
                <ShoppingCart size={18} />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold border-2 border-white dark:border-[#0F172A] px-1">
                    {cartItems.length}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <Link
                to={ROUTE_PATHS.dashboard}
                className="flex items-center gap-3 ml-2 pl-4 border-l border-gray-200 dark:border-slate-700 cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div className="text-right hidden lg:block">
                  <div className="text-sm font-bold text-gray-900 dark:text-white leading-none">
                    {user.username ?? 'User'}
                  </div>
                </div>
                <div className="w-9 h-9 rounded-full bg-linear-to-r from-blue-500 to-cyan-500 p-0.5 ring-2 ring-white dark:ring-slate-800 shadow-md">
                  <Avatar className="h-full w-full">
                    {user.avatar && <AvatarImage src={user.avatar} alt={user.username ?? 'User'} />}
                    <AvatarFallback className="bg-gray-800 text-white text-xs font-bold">
                      {(user.username ?? 'U').charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </Link>
            ) : (
              <Link to={ROUTE_PATHS.login} className="ml-2">
                 <Button className="shadow-md shadow-indigo-500/20">Sign In</Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-600 dark:text-gray-300 p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
          </div>
        </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] px-4 py-4 space-y-4 absolute w-full shadow-2xl z-50">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="block py-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
      </nav>
    </TooltipProvider>
  );
};
