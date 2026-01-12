import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MessageCircle, Search, Star, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { queryKeys } from '@/constants/queryKeys'
import { adminApi } from '@/services/adminApi'

export const ReviewsPage = () => {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all')
  const [selectedProductId, setSelectedProductId] = useState<number | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const { data: products = [] } = useQuery({
    queryKey: queryKeys.docProducts,
    queryFn: () => adminApi.fetchDocProducts(),
  })

  const { data: reviews = [] } = useQuery({
    queryKey: ['reviews', selectedProductId],
    queryFn: () => 
      selectedProductId === 'all' 
        ? adminApi.fetchAllReviews()
        : adminApi.fetchReviews(selectedProductId),
  })

  const stats = useMemo(() => {
    const total = reviews.length
    const avgRating = total > 0 
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1)
      : '0.0'
    const fiveStarCount = reviews.filter(r => r.rating === 5).length
    const fiveStarPercentage = total > 0 
      ? Math.round((fiveStarCount / total) * 100)
      : 0

    return {
      total,
      avgRating,
      fiveStarPercentage
    }
  }, [reviews])

  const filteredReviews = useMemo(() => {
    return reviews.filter(review => {
      const matchesRating = filterRating === 'all' || review.rating === filterRating
      const matchesSearch = searchQuery === '' || 
        review.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.content.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesRating && matchesSearch
    })
  }, [reviews, filterRating, searchQuery])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Reviews & Ratings
        </h1>
        <p className="text-sm text-gray-500">Manage customer feedback and product reputation.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatsCard 
          label="Total Reviews" 
          value={stats.total.toString()} 
          icon={MessageCircle} 
          colorClass="bg-linear-to-br from-indigo-50 to-indigo-100 text-indigo-600" 
        />
        <StatsCard 
          label="Average Rating" 
          value={`${stats.avgRating}/5.0`} 
          icon={Star} 
          colorClass="bg-linear-to-br from-yellow-50 to-yellow-100 text-yellow-600" 
        />
        <StatsCard 
          label="5 Star Reviews" 
          value={`${stats.fiveStarPercentage}%`} 
          icon={TrendingUp} 
          colorClass="bg-linear-to-br from-green-50 to-green-100 text-green-600" 
        />
      </div>

      <Card className="p-6 bg-linear-to-br from-white to-gray-50/50 border-2 border-gray-100 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex items-center gap-3 flex-1">
            <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">Product:</span>
            <Select
              value={selectedProductId.toString()}
              onValueChange={(value) => setSelectedProductId(value === 'all' ? 'all' : Number(value))}
            >
              <SelectTrigger className="bg-white border-2 border-gray-200 text-gray-700 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 h-auto p-2.5 font-medium shadow-sm hover:border-gray-300 transition-colors flex-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Products</SelectItem>
                {products.map((product) => (
                  <SelectItem key={product.id} value={product.id.toString()}>
                    {product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-3 flex-1">
            <Select
              value={filterRating.toString()}
              onValueChange={(value) => setFilterRating(value === 'all' ? 'all' : Number(value))}
            >
              <SelectTrigger className="bg-white border-2 border-gray-200 text-gray-700 text-sm rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 h-auto p-2.5 font-medium shadow-sm hover:border-gray-300 transition-colors">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stars</SelectItem>
                <SelectItem value="5">⭐⭐⭐⭐⭐ (5 Stars)</SelectItem>
                <SelectItem value="4">⭐⭐⭐⭐ (4 Stars)</SelectItem>
                <SelectItem value="3">⭐⭐⭐ (3 Stars)</SelectItem>
                <SelectItem value="2">⭐⭐ (2 Stars)</SelectItem>
                <SelectItem value="1">⭐ (1 Star)</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search reviews..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-gray-200 bg-white text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none font-medium shadow-sm hover:border-gray-300 transition-colors"
              />
            </div>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-4">
        {filteredReviews.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                <MessageCircle size={32} className="text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">No reviews found</h3>
              <p className="text-sm text-gray-500">Try adjusting your filters or search query.</p>
            </div>
          </Card>
        ) : (
          filteredReviews.map((review) => (
            <Card key={review.id} className="p-6 transition-all hover:shadow-lg hover:border-indigo-100 border-2 border-transparent bg-linear-to-br from-white to-gray-50/30">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg border-2 border-white shadow-md">
                  {review.username?.charAt(0)?.toUpperCase() || '?'}
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3">
                    <div>
                      <h4 className="font-bold text-gray-900 text-base">{review.username || 'Anonymous'}</h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={`${review.id}-${i}`}
                              size={16}
                              fill={i < review.rating ? 'currentColor' : 'none'}
                              className={i < review.rating ? 'text-yellow-400' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-gray-400 font-medium">• {new Date(review.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                      </div>
                    </div>
                  {('product_name' in review) && (review as any).product_name && (
                    <Badge className="bg-linear-to-r from-indigo-50 to-purple-50 text-indigo-700 border border-indigo-100 mt-2 sm:mt-0 font-semibold">
                      <MessageCircle size={14} className="mr-1" />
                      {(review as any).product_name}
                    </Badge>
                  )}
                  </div>

                  <p className="text-gray-700 text-sm leading-relaxed">{review.content}</p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}

const StatsCard = ({
  label,
  value,
  icon: Icon,
  colorClass,
}: {
  label: string
  value: string
  icon: typeof MessageCircle
  colorClass: string
}) => (
  <Card className="p-4 flex items-center gap-4">
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${colorClass}`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{label}</p>
      <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
    </div>
  </Card>
)
