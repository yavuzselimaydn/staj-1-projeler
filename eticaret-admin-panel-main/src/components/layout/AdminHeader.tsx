import { Bell, Menu } from 'lucide-react'
import type { ReactNode } from 'react'

interface AdminHeaderProps {
  title: string
  trail?: ReactNode
  onToggleSidebar: () => void
  userName: string
  avatar?: string
}

export const AdminHeader = ({ title, trail, onToggleSidebar, userName, avatar }: AdminHeaderProps) => (
  <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 shadow-sm">
    <div className="flex items-center text-sm text-gray-500 gap-2">
      <button
        onClick={onToggleSidebar}
        className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2"
      >
        <Menu size={20} />
      </button>
      <span className="hover:text-gray-900 cursor-pointer capitalize hidden sm:inline">{title}</span>
      {trail}
    </div>

    <div className="flex items-center gap-6">
      <div className="relative cursor-pointer">
        <Bell size={20} className="text-gray-400 hover:text-gray-600" />
        <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
      </div>
      <div className="flex items-center gap-3 pl-6 border-l border-gray-100 cursor-pointer">
        <img
          src={
            avatar ||
            'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
          }
          className="w-8 h-8 rounded-full bg-gray-200 ring-2 ring-white shadow-sm"
          alt="Admin"
        />
        <span className="text-sm font-medium text-gray-700">{userName}</span>
      </div>
    </div>
  </header>
)
