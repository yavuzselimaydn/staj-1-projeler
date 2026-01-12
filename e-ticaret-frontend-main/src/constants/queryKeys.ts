export const QUERY_KEYS = {
  products: ['products'] as const,
  product: (id?: number | string) => ['product', id] as const,
  reviews: (productId?: number | string) => ['reviews', productId] as const,
  blogPosts: ['blog-posts'] as const,
  blogPost: (id?: number | string) => ['blog-post', id] as const,
  documentationProducts: ['documentation-products'] as const,
  documentation: (productId?: number | string) => ['documentation', productId] as const,
  categories: ['categories'] as const,
  technologies: (categoryId?: number | string) => ['technologies', categoryId] as const,
  allTechnologies: ['technologies', 'all'] as const,
};
