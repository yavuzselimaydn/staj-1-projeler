import type { LucideIcon } from 'lucide-react'

export type TimeRange = '7d' | '30d' | 'year'

export type CategoryKey = 'MOBILE_APP' | 'WEB_TEMPLATE' | 'BACKEND_API' | 'DESKTOP_APP'

export interface CategoryConfig {
  label: string
  color: string
  icon: LucideIcon
}

export interface DashboardSnapshot {
  revenue: string
  revenue_trend: number
  orders: number
  orders_trend: number
  customers: number
  customers_trend: number
  growth: string
  chartData: number[]
}

export interface ProductTechRequirement {
  label: string
  value: string
}

export interface ProductDependency {
  name: string
  version: string
  desc?: string
}

export interface ProductTechDetails {
  file_tree: string
  requirements: ProductTechRequirement[]
  dependencies: ProductDependency[]
}

export interface ProductFeature {
  title: string
  description: string
  icon: string
}

export type CalloutType = 'info' | 'warning' | 'success'

export interface EditorCallout {
  title: string
  content: string
  color: string
  icon?: string
}

export interface EditorContent {
  heading: string
  content: string
  highlights: string[]
  callout: EditorCallout
}

export interface Category {
  id: number
  name: string
  icon: string
}

export interface Technology {
  id: number
  name: string
  icon?: string
}

export interface Product {
  id: number
  title: string
  short_description: string
  category: CategoryKey
  categoryId?: number
  price: number
  discount_price: number | null
  rating: number
  reviews: number
  sales: number
  last_updated: string
  thumbnail: string
  images?: string[]
  version?: string
  tech?: { name: string; icon?: string }[]
  techIds?: number[]
  tech_details?: ProductTechDetails
  features_list?: ProductFeature[]
  editor_content?: EditorContent
  thumbnailIndex?: number
}

export type ProductFormValues = Omit<
  Product,
  'id' | 'last_updated' | 'thumbnail' | 'sales' | 'rating' | 'reviews'
> & { id?: number }

export interface BlogSection {
  id: string | number
  heading?: string
  type?: 'paragraph' | 'quote' | 'list' | 'text'
  // Unified content field for UI, but API might send bullets/paragraphs/text
  content?: string 
  // API specific fields
  bullets?: string[]
  paragraphs?: string[]
  text?: string
}

export interface BlogBenefit {
  title: string
  description: string
}

export interface BlogPost {
  id: number
  title: string
  category: string
  username: string
  date: string
  readTime: string
  short_desc?: string
  intro: string
  sections: BlogSection[]
  keyBenefits: BlogBenefit[]
}

export interface DocBlock {
  id: string
  type: 'text' | 'code' | 'alert'
  content: string
  variant?: 'info' | 'warning' | 'danger'
  language?: string
}

export interface DocPage {
  id: string
  title: string
  description: string
  blocks: DocBlock[]
}

export interface DocSection {
  id: string
  title: string
  pages: DocPage[]
}

export interface DocProject {
  id: string
  name: string
  updated: string
  status: 'Published' | 'Draft'
  sections: DocSection[]
}

export interface Message {
  id: number
  name: string
  email: string
  avatar?: string
  subject: string
  preview: string
  content: string
  date: string
  fullDate: string
  unread: boolean
  starred: boolean
  labels: string[]
}

export interface Review {
  id: number
  user: { name: string; avatar: string }
  product: string
  rating: number
  date: string
  content: string
  status: 'Published' | 'Pending'
  likes: number
  replies: number
}

export interface UserProfile {
  name: string
  email: string
  avatar?: string
  firstName?: string
  lastName?: string
  bio?: string
}

export interface LoginFormValues {
  email: string
  password: string
}

export interface ApiResponse<T> {
  timestamp?: string
  success: boolean
  data: T
  status?: number
  message?: string
}

export interface AuthUser {
  name?: string
  email?: string
  role?: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  accessTokenExpiresAt: number
  username: string
}
