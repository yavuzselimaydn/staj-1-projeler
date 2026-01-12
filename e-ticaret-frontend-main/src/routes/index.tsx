import type { ReactElement } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTE_PATHS } from '@/constants/routes';
import { About } from '@/pages/about/About';
import { AuthForm } from '@/pages/auth/Login';
import { ForgotPassword } from '@/pages/auth/ForgotPassword';
import OAuthCallback from '@/pages/auth/OAuthCallback';
import { Register } from '@/pages/auth/Register';
import { BlogDetail } from '@/pages/blog/BlogDetail';
import { BlogList } from '@/pages/blog/BlogList';
import { Cart } from '@/pages/cart/Cart';
import { Contact } from '@/pages/contact/Contact';
import { Dashboard } from '@/pages/dashboard/Dashboard';
import { Documentation } from '@/pages/documentation/Documentation';
import { Home } from '@/pages/home/Home';
import { ProductDetail } from '@/pages/product/ProductDetail';
import ProductListing from '@/pages/product/ProductListing';
import { TermsOfService } from '@/pages/legal/TermsOfService';
import { ProtectedRoute } from './ProtectedRoute';

interface AppRoute {
  path: string;
  element: ReactElement;
  isProtected?: boolean;
}

const routeConfig: AppRoute[] = [
  { path: ROUTE_PATHS.home, element: <Home /> },
  { path: ROUTE_PATHS.products, element: <ProductListing /> },
  { path: ROUTE_PATHS.productDetail(), element: <ProductDetail /> },
  { path: ROUTE_PATHS.blog, element: <BlogList /> },
  { path: ROUTE_PATHS.blogDetail(), element: <BlogDetail /> },
  { path: ROUTE_PATHS.docs, element: <Documentation /> },
  { path: ROUTE_PATHS.login, element: <AuthForm /> },
  { path: ROUTE_PATHS.register, element: <Register /> },
  { path: ROUTE_PATHS.forgotPassword, element: <ForgotPassword /> },
  { path: ROUTE_PATHS.oauthCallback, element: <OAuthCallback /> },
  { path: ROUTE_PATHS.cart, element: <Cart /> },
  { path: ROUTE_PATHS.about, element: <About /> },
  { path: ROUTE_PATHS.contact, element: <Contact /> },
  { path: ROUTE_PATHS.terms, element: <TermsOfService /> },
  { path: ROUTE_PATHS.dashboard, element: <Dashboard />, isProtected: true },
];

export const AppRoutes = () => (
  <Routes>
    {routeConfig.map(({ path, element, isProtected }) => (
      <Route
        key={path}
        path={path}
        element={isProtected ? <ProtectedRoute>{element}</ProtectedRoute> : element}
      />
    ))}
    <Route path="*" element={<Navigate to={ROUTE_PATHS.home} replace />} />
  </Routes>
);
