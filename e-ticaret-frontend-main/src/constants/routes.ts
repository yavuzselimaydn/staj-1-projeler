export type RoutePathBuilder = (id?: number | string) => string;

export const ROUTE_PATHS = {
  home: '/',
  products: '/products',
  productDetail: ((id: number | string = ':id') => `/products/${id}`) as RoutePathBuilder,
  blog: '/blog',
  blogDetail: ((id: number | string = ':id') => `/blog/${id}`) as RoutePathBuilder,
  docs: '/docs',
  about: '/about',
  contact: '/contact',
  cart: '/cart',
  dashboard: '/dashboard',
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  oauthCallback: '/auth/oauth2/callback',
  terms: '/terms',
};
