import { Layout, Monitor, Server, Smartphone } from 'lucide-react'
import { type CategoryConfig, type CategoryKey } from '@/types/admin'

export const CATEGORIES: Record<CategoryKey, CategoryConfig> = {
  MOBILE_APP: {
    label: 'Mobile App',
    color: 'bg-blue-50 text-blue-700 ring-1 ring-blue-700/10',
    icon: Smartphone,
  },
  WEB_TEMPLATE: {
    label: 'Web Template',
    color: 'bg-green-50 text-green-700 ring-1 ring-green-600/20',
    icon: Layout,
  },
  BACKEND_API: {
    label: 'Backend API',
    color: 'bg-purple-50 text-purple-700 ring-1 ring-purple-700/10',
    icon: Server,
  },
  DESKTOP_APP: {
    label: 'Desktop App',
    color: 'bg-orange-50 text-orange-700 ring-1 ring-orange-700/10',
    icon: Monitor,
  },
}

export const CATEGORY_OPTIONS = Object.entries(CATEGORIES).map(([value, item]) => ({
  value: value as CategoryKey,
  label: item.label,
}))
