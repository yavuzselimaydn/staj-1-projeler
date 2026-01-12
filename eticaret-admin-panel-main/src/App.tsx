import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { ROUTES } from '@/constants/routes'
import { LoginPage } from '@/pages/auth/LoginPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { ProductsPage } from '@/pages/products/ProductsPage'
import { ProductFormPage } from '@/pages/products/ProductFormPage'
import { DocsPage } from '@/pages/docs/DocsPage'
import { BlogListPage } from '@/pages/blogs/BlogListPage'
import { BlogFormPage } from '@/pages/blogs/BlogFormPage'
import { MessagesPage } from '@/pages/messages/MessagesPage'
import { ReviewsPage } from '@/pages/reviews/ReviewsPage'

const App = () => (
  <Routes>
    <Route path={ROUTES.login} element={<LoginPage />} />
    <Route element={<ProtectedRoute />}>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Navigate to={ROUTES.dashboard} replace />} />
        <Route path={ROUTES.dashboard} element={<DashboardPage />} />
        <Route path={ROUTES.products} element={<ProductsPage />} />
        <Route path={ROUTES.productNew} element={<ProductFormPage />} />
        <Route path={ROUTES.productEdit()} element={<ProductFormPage />} />
        <Route path={ROUTES.blogs} element={<BlogListPage />} />
        <Route path={ROUTES.blogNew} element={<BlogFormPage />} />
        <Route path={ROUTES.blogEdit()} element={<BlogFormPage />} />
        <Route path={ROUTES.docs} element={<DocsPage />} />
        <Route path={ROUTES.messages} element={<MessagesPage />} />
        <Route path={ROUTES.reviews} element={<ReviewsPage />} />
      </Route>
    </Route>
    <Route path="*" element={<Navigate to={ROUTES.dashboard} replace />} />
  </Routes>
)

export default App
