import { apiClient } from './apiClient'
import type {
  ApiResponse,
  BlogPost,
  DocProject,
  Product,
  ProductFormValues,
  ProductTechRequirement,
  TimeRange,
} from '@/types/admin'
import { DASHBOARD_DATA } from '@/constants/mockData'

const unwrap = <T>(response: { data: ApiResponse<T> }) => response.data.data

const toProductFormData = (payload: ProductFormValues, files?: File[] | null) => {
  const formData = new FormData()

  const editor_description = {
    heading: payload.editor_content?.heading ?? '',
    content: payload.editor_content?.content ?? '',
    highlights: payload.editor_content?.highlights ?? [],
    callout: {
      title: payload.editor_content?.callout.title ?? '',
      content: payload.editor_content?.callout.content ?? '',
      icon: payload.editor_content?.callout.icon ?? '',
      color: payload.editor_content?.callout.color ?? 'indigo',
    },
  }

  const tech_details = {
    file_tree: payload.tech_details?.file_tree ?? '',
    requirements: payload.tech_details?.requirements ?? [],
    dependencies: (payload.tech_details?.dependencies || []).map((d) => ({
      name: d.name,
      ver: (d as { ver?: string; version?: string }).ver ?? (d as { version?: string }).version ?? '',
      desc: (d as { desc?: string }).desc ?? '',
    })),
  }

  const product = {
    title: payload.title,
    categoryId: payload.categoryId,
    price: Number(payload.price),
    discount_price: payload.discount_price === null ? null : Number(payload.discount_price),
    version: payload.version ?? '',
    short_description: payload.short_description,
    images: payload.images || [],
    techIds: payload.techIds || [],
    thumbnailIndex: payload.thumbnailIndex ?? 0,
    thumbnail_index: payload.thumbnailIndex ?? 0,
    editor_description,
    features_list: (payload.features_list || []).map((f) => ({
      title: f.title,
      desc: f.description ?? f.title ?? '',
      icon: f.icon ?? 'zap',
    })),
    tech_details,
  }

  if (files && files.length > 0) {
    files.forEach((file) => formData.append('images', file))
  }
  formData.append('product', JSON.stringify(product))

  return formData
}

type ApiProduct = {
  id: number
  title: string
  category: string
  price: number
  discount_price?: number | null
  tech?: Array<{ id: number; name: string; icon?: string }> | string[]
  images?: string[]
  image?: string
  short_description?: string
  short_desc?: string
  description?: string
  rating?: number
  reviews?: number
  sales?: number
  created_at?: string
  version?: string
  thumbnailIndex?: number
  thumbnail_index?: number
  editor_description?: {
    heading?: string
    content?: string
    highlights?: string[]
    callout?: { title?: string; content?: string; icon?: string; color?: string }
  }
  features_list?: Array<{ title: string; desc: string; icon: string }>
  tech_details?: {
    file_tree: string
    requirements: ProductTechRequirement[]
    dependencies: Array<{ name: string; ver?: string; version?: string; desc?: string }>
  }
}

const mapApiProductToUi = (apiProduct: ApiProduct): Product => {
  const images: string[] = apiProduct.images || (apiProduct.image ? [apiProduct.image] : [])
  
  const rawTech = apiProduct.tech || []
  let techList: { name: string; icon?: string }[] = []
  let techIds: number[] = []

  if (Array.isArray(rawTech) && rawTech.length > 0) {
    if (typeof rawTech[0] === 'string') {
      techList = (rawTech as string[]).map(name => ({ name }))
    } else {
      const techObjs = rawTech as Array<{ id: number; name: string; icon?: string }>
      techList = techObjs.map((t) => ({ name: t.name, icon: t.icon }))
      techIds = techObjs.map((t) => t.id)
    }
  }

  return {
    id: apiProduct.id,
    title: apiProduct.title,
    short_description: apiProduct.short_description || apiProduct.short_desc || apiProduct.description || '',
    category: apiProduct.category as Product['category'],
    price: apiProduct.price,
    discount_price: apiProduct.discount_price ?? null,
    rating: apiProduct.rating ?? 5,
    reviews: apiProduct.reviews ?? 0,
    sales: apiProduct.sales ?? 0,
    last_updated: apiProduct.created_at || 'Just now',
    thumbnail: images[apiProduct.thumbnailIndex ?? apiProduct.thumbnail_index ?? 0] || images[0] || '',
    images,
    version: apiProduct.version,
    tech: techList,
    techIds: techIds,
    tech_details: apiProduct.tech_details
      ? {
          file_tree: apiProduct.tech_details.file_tree,
          requirements: apiProduct.tech_details.requirements,
          dependencies: apiProduct.tech_details.dependencies.map((d) => ({
            name: d.name,
            version: d.ver || d.version || '',
            desc: d.desc,
          })),
        }
      : undefined,
    features_list: (apiProduct.features_list || []).map((f) => ({
      title: f.title,
      description: f.desc,
      icon: f.icon,
    })),
    editor_content: apiProduct.editor_description
      ? {
          heading: apiProduct.editor_description.heading || '',
          content: apiProduct.editor_description.content || '',
          highlights: apiProduct.editor_description.highlights || [],
          callout: {
            title: apiProduct.editor_description.callout?.title || '',
            content: apiProduct.editor_description.callout?.content || '',
            color: apiProduct.editor_description.callout?.color || 'indigo',
            icon: apiProduct.editor_description.callout?.icon,
          },
        }
      : undefined,
    thumbnailIndex: apiProduct.thumbnailIndex ?? apiProduct.thumbnail_index ?? 0,
  }
}

const toBlogPayload = (post: BlogPost) => {
  return {
    ...post,
    category: post.category.toUpperCase(),
  }
}

export const adminApi = {
  async fetchSnapshot(range: TimeRange) {
    // Placeholder until backend endpoint for dashboard metrics exists
    return DASHBOARD_DATA[range]
  },

  async fetchProducts() {
    const res = await apiClient.get<ApiResponse<ApiProduct[]>>('/api/products')
    return unwrap(res).map(mapApiProductToUi)
  },

  async getCategories() {
    const res = await apiClient.get<ApiResponse<Array<{ id: number; name: string; icon: string }>>>('/api/categories')
    return unwrap(res)
  },

  async getTechnologies(categoryId: number) {
    const res = await apiClient.get<ApiResponse<Array<{ id: number; name: string; icon?: string }>>>(`/api/categories/${categoryId}/technologies`)
    return unwrap(res)
  },

  async fetchProductById(id: number) {
    const res = await apiClient.get<ApiResponse<ApiProduct>>(`/api/products/${id}`)
    return mapApiProductToUi(unwrap(res))
  },

  async createProduct(payload: ProductFormValues, files?: File[] | null) {
    const body = toProductFormData(payload, files)
    const res = await apiClient.post<ApiResponse<ApiProduct>>('/api/admin/products', body)
    return mapApiProductToUi(unwrap(res))
  },

  async updateProduct(productId: number, payload: ProductFormValues, files?: File[] | null) {
    const body = toProductFormData(payload, files)
    const res = await apiClient.put<ApiResponse<ApiProduct>>(`/api/admin/products/${productId}`, body)
    console.log(res)
    return mapApiProductToUi(unwrap(res))
  },

  async deleteProduct(productId: number) {
    await apiClient.delete(`/api/admin/products/${productId}`)
  },

  async fetchBlogs() {
    const res = await apiClient.get<ApiResponse<Array<{ id: number; title: string; category: string; username: string; date: string; short_desc: string }>>>('/api/blogs')
    return unwrap(res)
  },

  async fetchBlogById(id: number) {
    const res = await apiClient.get<ApiResponse<BlogPost>>(`/api/blogs/${id}`)
    const blog = unwrap(res)
    // Normalize sections to have consistent structure
    if (blog.sections) {
      blog.sections = blog.sections.map(s => ({
        ...s,
        type: s.type || (s.bullets ? 'list' : s.paragraphs ? 'text' : 'text')
      }))
    }
    return blog
  },

  async createBlog(payload: BlogPost) {
    const { id, ...rest } = toBlogPayload(payload)
    const res = await apiClient.post<ApiResponse<BlogPost>>('/api/admin/blogs', rest)
    return unwrap(res)
  },

  async updateBlog(payload: BlogPost) {
    const apiPayload = toBlogPayload(payload)
    console.log(apiPayload)
    const res = await apiClient.put<ApiResponse<BlogPost>>(`/api/admin/blogs/${payload.id}`, apiPayload)
    return unwrap(res)
  },

  async upsertBlog(payload: BlogPost) {
    // Deprecated: Use createBlog or updateBlog
    if (payload.id && payload.id > 1000000000000) { // Simple check if it's a timestamp (new) or real ID
       // This is risky, better to use explicit methods
       return this.createBlog(payload)
    }
    return this.updateBlog(payload)
  },

  async deleteBlog(id: number) {
    await apiClient.delete(`/api/admin/blogs/${id}`)
  },

  async fetchDocProducts() {
    const res = await apiClient.get<ApiResponse<Array<{ id: number; name: string; type: string; version: string }>>>(
      '/api/documentation/products',
    )
    return unwrap(res)
  },

  async fetchDocumentation(productId: number) {
    const res = await apiClient.get<ApiResponse<DocProject>>(`/api/products/${productId}/documentation`)
    return unwrap(res)
  },

  async createDocumentation(productId: number, payload: DocProject) {
    const res = await apiClient.post<ApiResponse<DocProject>>(`/api/admin/products/${productId}/documentation`, payload)
    return unwrap(res)
  },

  async updateDocumentation(productId: number, payload: DocProject) {
    console.log(payload)
    const res = await apiClient.put<ApiResponse<DocProject>>(`/api/admin/products/${productId}/documentation`, payload)
    return unwrap(res)
  },

  async upsertDocumentation(productId: number, payload: DocProject) {
     // Deprecated
    const method = payload.sections && payload.sections.length > 0 ? 'put' : 'post'
    if (method === 'put') {
      return this.updateDocumentation(productId, payload)
    }
    return this.createDocumentation(productId, payload)
  },

  async deleteDocumentation(productId: number) {
    await apiClient.delete(`/api/admin/products/${productId}/documentation`)
  },

  async fetchMessages() {
    const res = await apiClient.get<ApiResponse<Array<{ id: number; fullName: string; email: string; message: string; ipAddress: string; createdAt: string }>>>(
      '/api/admin/contacts',
    )
    return unwrap(res)
  },

  async fetchReviews(productId: number) {
    const res = await apiClient.get<ApiResponse<Array<{
      id: number
      username: string
      rating: number
      content: string
      created_at: string
    }>>>(`/api/products/${productId}/reviews`)
    return unwrap(res)
  },

  async fetchAllReviews() {
    const res = await apiClient.get<ApiResponse<Array<{
      id: number
      username: string
      rating: number
      content: string
      created_at: string
      product_id: number
      product_name: string
    }>>>('/api/admin/reviews')
    return unwrap(res)
  },

  async deleteReview(reviewId: number) {
    await apiClient.delete(`/api/reviews/${reviewId}`)
  },
}
