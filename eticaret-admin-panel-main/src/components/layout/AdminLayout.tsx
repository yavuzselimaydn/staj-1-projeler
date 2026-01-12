import { ChevronRight } from 'lucide-react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { AdminSidebar } from './AdminSidebar'
import { AdminHeader } from './AdminHeader'
import { useAppDispatch, useAppSelector } from '@/hooks/store'
import { logout } from '@/store/authSlice'
import { setSidebarOpen, setCustomTrail } from '@/store/uiSlice'
import { ROUTES } from '@/constants/routes'

const formatSegment = (segment?: string) =>
  segment ? segment.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase()) : ''

export const AdminLayout = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen)
  const customTrail = useAppSelector((state) => state.ui.customTrail)
  const user = useAppSelector((state) => state.auth.user)
  const theme = useAppSelector((state) => state.ui.theme)

  const segments = location.pathname.split('/').filter(Boolean)
  const [root, sub] = segments

  // Reset custom trail on route change
  useEffect(() => {
    dispatch(setCustomTrail(null))
  }, [location.pathname, dispatch])

  const title = formatSegment(root || 'dashboard')
  const trailText = customTrail || (sub ? formatSegment(sub) : null)
  
  const trail =
    trailText ? (
      <>
        <ChevronRight size={14} />
        <span className="font-semibold text-gray-900 capitalize truncate max-w-[200px] sm:max-w-md">{trailText}</span>
      </>
    ) : null

  const handleLogout = () => {
    dispatch(logout())
    navigate(ROUTES.login)
  }

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      <AdminSidebar
        isOpen={sidebarOpen}
        onClose={() => dispatch(setSidebarOpen(false))}
        onLogout={handleLogout}
      />

      <main className="md:ml-[260px] ml-0 flex-1 flex flex-col min-w-0 transition-all duration-300">
        <AdminHeader
          title={title}
          trail={trail}
          onToggleSidebar={() => dispatch(setSidebarOpen(!sidebarOpen))}
          userName={user?.name || 'Admin User'}
          avatar={user?.avatar}
        />
        <div className="p-8">
          <Outlet />
        </div>
      </main>

      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => dispatch(setSidebarOpen(false))}
        />
      )}
    </div>
  )
}
