import { BookOpen, Box, FileText, Home, LogOut, Mail, Star } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { ROUTES } from '@/constants/routes'
import { type ReactNode } from 'react'

interface NavItem {
  label: string
  to: string
  icon: ReactNode
}

interface SidebarSection {
  title: string
  items: NavItem[]
}

interface AdminSidebarProps {
  isOpen: boolean
  onClose: () => void
  onLogout: () => void
}

const sections: SidebarSection[] = [
  {
    title: 'Main',
    items: [
      { label: 'Dashboard', to: ROUTES.dashboard, icon: <Home size={18} /> },
      { label: 'Products', to: ROUTES.products, icon: <Box size={18} /> },
      { label: 'Blogs', to: ROUTES.blogs, icon: <FileText size={18} /> },
      { label: 'Documentation', to: ROUTES.docs, icon: <BookOpen size={18} /> },
    ],
  },
  {
    title: 'Social & Inbox',
    items: [
      { label: 'Messages', to: ROUTES.messages, icon: <Mail size={18} /> },
      { label: 'Reviews', to: ROUTES.reviews, icon: <Star size={18} /> },
    ],
  },
]

export const AdminSidebar = ({ isOpen, onClose, onLogout }: AdminSidebarProps) => (
  <aside
    className={`w-[260px] bg-slate-900 text-slate-300 flex flex-col fixed h-full z-50 transition-transform duration-300 ease-in-out ${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    } md:translate-x-0`}
  >
    <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800">
      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
        <Box size={18} />
      </div>
      <span className="text-white font-bold tracking-wide">StarterKit</span>
    </div>

    <nav className="flex-1 py-6 px-3 space-y-8 overflow-y-auto">
      {sections.map((section) => (
        <div key={section.title}>
          <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">{section.title}</p>
          <div className="space-y-1">
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20'
                      : 'hover:bg-slate-800 hover:text-white'
                  }`
                }
                onClick={onClose}
              >
                <span className="flex items-center gap-3">
                  {item.icon}
                  {item.label}
                </span>
              </NavLink>
            ))}
          </div>
        </div>
      ))}

      <div>
        <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Account</p>
        <div className="space-y-1">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>
    </nav>

    <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500">v1.0.0 | Admin Panel</div>
  </aside>
)
