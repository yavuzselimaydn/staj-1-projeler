export const ROUTES = {
  login: '/login',
  dashboard: '/dashboard',
  products: '/products',
  productNew: '/products/new',
  productEdit: (productId = ':productId') => `/products/${productId}`,
  blogs: '/blogs',
  blogNew: '/blogs/new',
  blogEdit: (blogId = ':blogId') => `/blogs/${blogId}`,
  docs: '/docs',
  messages: '/messages',
  reviews: '/reviews',
} as const

export const DEFAULT_REDIRECT = ROUTES.dashboard
