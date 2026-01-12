import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Box, Edit2, Plus, Search, Star, Trash2, PackageX, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { CATEGORIES } from '@/constants/categories'
import { ROUTES } from '@/constants/routes'
import { queryKeys } from '@/constants/queryKeys'
import { adminApi } from '@/services/adminApi'
import { toast } from 'sonner'
import { getIcon } from '@/lib/icons'
import type { Product } from '@/types/admin'

export const ProductsPage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [searchTerm, setSearchTerm] = useState('')
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const { data: products = [], isLoading } = useQuery({
    queryKey: queryKeys.products,
    queryFn: () => adminApi.fetchProducts(),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminApi.deleteProduct(id),
    onSuccess: (_, id) => {
      queryClient.setQueryData<Product[]>(queryKeys.products, (prev = []) =>
        prev.filter((product) => product.id !== id),
      )
      toast.success('Product deleted successfully')
      setDeleteId(null)
    },
  })

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.toLowerCase()
    return products.filter((product) =>
      product.title.toLowerCase().includes(normalizedSearch)
    )
  }, [products, searchTerm])

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
          <div>
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton className="h-4 w-64" />
          </div>
          <Skeleton className="h-10 w-32" />
        </div>
        <Card className="overflow-hidden border-0 shadow-sm">
          <div className="p-6 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="w-16 h-16 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <Skeleton className="h-8 w-24" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Products</h1>
          <p className="text-gray-500 mt-1">Manage your digital products and templates.</p>
        </div>
        <Button onClick={() => navigate(ROUTES.productNew)} className="shadow-lg shadow-indigo-500/20">
          <Plus size={18} /> Add Product
        </Button>
      </div>

      {/* Search & Filter Bar */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
        </div>
        <input
          type="text"
          placeholder="Search products by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="block w-full pl-11 pr-4 py-4 bg-white border-0 rounded-2xl text-gray-900 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] ring-1 ring-gray-100 placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all text-base"
        />
      </div>

      {/* Products List */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
            >
              {/* Thumbnail */}
              <div className="relative shrink-0">
                <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 shadow-inner">
                  {product.thumbnail ? (
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <Box size={32} />
                    </div>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <Badge
                    className={`${CATEGORIES[product.category]?.color || 'bg-gray-100 text-gray-800'} rounded-md px-2 py-0.5 text-xs font-medium`}
                  >
                    {CATEGORIES[product.category]?.icon && (
                      <span className="mr-1 inline-flex">{CATEGORIES[product.category]?.icon}</span>
                    )}
                    {CATEGORIES[product.category]?.label || product.category}
                  </Badge>
                  {product.rating > 0 && (
                    <div className="flex items-center gap-1 text-xs font-medium text-amber-500 bg-amber-50 px-2 py-0.5 rounded-md">
                      <Star size={10} className="fill-current" />
                      {product.rating}
                    </div>
                  )}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {product.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mt-1 leading-relaxed">
                    {product.short_description}
                  </p>
                </div>

                {/* Tech Stack */}
                {product.tech && product.tech.length > 0 && (
                  <div className="flex items-center gap-2 pt-1">
                    {product.tech.slice(0, 5).map((tech, idx) => {
                      const Icon = tech.icon ? getIcon(tech.icon) : getIcon(tech.name)
                      return (
                        <div
                          key={idx}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gray-50 text-xs font-medium text-gray-700 border border-gray-200/60 hover:bg-gray-100 hover:border-gray-300 transition-all"
                          title={tech.name}
                        >
                          <Icon size={14} className="text-gray-500" />
                          <span>{tech.name}</span>
                        </div>
                      )
                    })}
                    {product.tech.length > 5 && (
                      <span className="text-xs text-gray-400 font-medium px-2">+{product.tech.length - 5}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Price & Actions */}
              <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 sm:gap-6 pl-0 sm:pl-6 sm:border-l border-gray-100">
                <div className="text-right">
                  <div className="flex items-baseline gap-2 justify-end">
                    <span className="text-xl font-bold text-gray-900">
                      ${product.discount_price ?? product.price}
                    </span>
                    {product.discount_price && (
                      <span className="text-sm text-gray-400 line-through decoration-gray-300">
                        ${product.price}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-400 mt-1 hidden sm:block">One-time payment</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigate(ROUTES.productEdit(product.id.toString()))}
                    className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                    title="Edit Product"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button
                    onClick={() => setDeleteId(product.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Product"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center py-24 px-4 text-center bg-white rounded-3xl border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
            <PackageX className="w-10 h-10 text-indigo-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-500 max-w-md mb-8">
            {searchTerm
              ? `We couldn't find any products matching "${searchTerm}". Try adjusting your search terms.`
              : "You haven't added any products yet. Start by creating your first digital product."}
          </p>
          {searchTerm ? (
            <Button variant="secondary" onClick={() => setSearchTerm('')}>
              Clear Search
            </Button>
          ) : (
            <Button onClick={() => navigate(ROUTES.productNew)} size="lg" className="shadow-xl shadow-indigo-500/20">
              <Plus size={20} /> Create First Product
            </Button>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 animate-scale-in">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                <AlertTriangle size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Delete Product?</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Are you sure you want to delete this product? This action cannot be undone.
                </p>
              </div>
              <div className="flex gap-3 w-full mt-2">
                <Button variant="secondary" className="flex-1" onClick={() => setDeleteId(null)}>
                  Cancel
                </Button>
                <Button
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => deleteMutation.mutate(deleteId)}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
