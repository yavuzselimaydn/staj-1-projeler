import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Activity, ArrowUpRight, Download, RefreshCw, ShoppingBag, TrendingDown, TrendingUp, Users, Wallet } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { adminApi } from '@/services/adminApi'
import { queryKeys } from '@/constants/queryKeys'
import type { TimeRange } from '@/types/admin'

const topProducts = [
  { name: 'FinStack Pro', sales: '1,240', price: '$49', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100' },
  { name: 'E-Commerce UI', sales: '856', price: '$129', img: 'https://images.unsplash.com/photo-1512428559087-560fa5ce7d87?w=100' },
  { name: 'SaaS Starter', sales: '645', price: '$89', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100' },
  { name: 'Banking App', sales: '432', price: '$199', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100' },
]

const timeRangeOptions: { id: TimeRange; label: string }[] = [
  { id: '7d', label: '7 Days' },
  { id: '30d', label: '30 Days' },
  { id: 'year', label: 'Year' },
]

export const DashboardPage = () => {
  const [timeRange, setTimeRange] = useState<TimeRange>('7d')
  const { data: snapshot, isLoading } = useQuery({
    queryKey: [...queryKeys.dashboard, timeRange],
    queryFn: () => adminApi.fetchSnapshot(timeRange),
  })

  const stats = useMemo(
    () => [
      {
        title: 'Total Revenue',
        value: snapshot?.revenue,
        trend: snapshot?.revenue_trend,
        icon: Wallet,
        color: 'bg-indigo-100 text-indigo-600',
        delay: '0ms',
      },
      {
        title: 'Total Orders',
        value: snapshot?.orders,
        trend: snapshot?.orders_trend,
        icon: ShoppingBag,
        color: 'bg-blue-100 text-blue-600',
        delay: '100ms',
      },
      {
        title: 'Active Customers',
        value: snapshot?.customers,
        trend: snapshot?.customers_trend,
        icon: Users,
        color: 'bg-orange-100 text-orange-600',
        delay: '200ms',
      },
      {
        title: 'Growth Rate',
        value: snapshot?.growth,
        trend: 8.4,
        icon: Activity,
        color: 'bg-green-100 text-green-600',
        delay: '300ms',
      },
    ],
    [snapshot],
  )

  const StatCard = ({
    title,
    value,
    trend,
    icon: Icon,
    color,
    delay,
  }: {
    title: string
    value?: string | number
    trend?: number
    icon: typeof Wallet
    color: string
    delay: string
  }) => (
    <Card
      className="p-5 flex flex-col justify-between hover:shadow-md transition-all duration-300 animate-slide-up"
      style={{ animationDelay: delay }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-xl ${color}`}>
          <Icon size={22} />
        </div>
        {trend != null && (
          <div
            className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
              trend > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
            }`}
          >
            {trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <div>
        <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
        {isLoading ? <Skeleton className="h-8 w-24 rounded-lg" /> : <h3 className="text-2xl font-bold text-gray-900">{value}</h3>}
      </div>
    </Card>
  )

  const AreaChart = ({ points }: { points?: number[] }) => {
    if (!points || points.length === 0) return null
    const height = 200
    const width = 1000
    const max = Math.max(...points)
    const min = Math.min(...points)

    const normalizedPoints = points.map((p, i) => {
      const x = (i / (points.length - 1)) * width
      const y = height - ((p - min) / (max - min)) * (height * 0.6) - 20
      return `${x},${y}`
    })

    const pathData = `M0,${height} L${normalizedPoints.join(' L')} L${width},${height} Z`
    const lineData = `M${normalizedPoints.join(' L')}`

    return (
      <div className="w-full h-64 relative overflow-hidden group">
        {isLoading && (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center">
            <RefreshCw className="animate-spin text-indigo-600" />
          </div>
        )}
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full preserve-3d" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={pathData} fill="url(#chartGradient)" className="transition-all duration-1000 ease-in-out" />
          <path
            d={lineData}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-all duration-1000 ease-in-out drop-shadow-sm"
          />
        </svg>
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
          <div className="bg-slate-900 text-white text-xs px-2 py-1 rounded shadow-lg transform -translate-y-8">View Details</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Overview of your business performance.</p>
        </div>

        <div className="flex gap-1 bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
          {timeRangeOptions.map((range) => (
            <button
              key={range.id}
              onClick={() => setTimeRange(range.id)}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                timeRange === range.id
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm ring-1 ring-indigo-100'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 overflow-hidden relative">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Revenue Trends</h3>
              <p className="text-sm text-gray-500">Comparison with previous period</p>
            </div>
            <Button variant="ghost" size="sm" className="text-xs">
              <Download size={14} /> Report
            </Button>
          </div>
          <AreaChart points={snapshot?.chartData} />
        </Card>

        <Card className="p-6 flex flex-col">
          <h3 className="font-bold text-gray-900 text-lg mb-1">Top Products</h3>
          <p className="text-sm text-gray-500 mb-6">Best selling items by volume</p>

          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {topProducts.map((item) => (
              <div
                key={item.name}
                className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group"
              >
                <img src={item.img} className="w-10 h-10 rounded-lg object-cover bg-gray-100" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm text-gray-900 truncate group-hover:text-indigo-600 transition-colors">
                    {item.name}
                  </p>
                  <p className="text-xs text-gray-500">{item.sales} sales</p>
                </div>
                <span className="font-bold text-sm text-gray-900">{item.price}</span>
              </div>
            ))}
          </div>
          <Button variant="secondary" className="w-full mt-4 text-xs">
            View All Inventory
          </Button>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div>
            <h3 className="font-bold text-gray-900 text-lg">Recent Orders</h3>
            <p className="text-sm text-gray-500">Latest transactions from your store</p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm">
              <Download size={14} /> Export
            </Button>
            <Button variant="ghost" size="sm">
              <ArrowUpRight size={14} /> See All
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white border-b border-gray-100">
              <tr>
                <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Order ID</th>
                <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Customer</th>
                <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                { id: '#ORD-7234', user: 'Alex Morgan', product: 'FinStack Pro', amount: '$49.00', status: 'Completed', date: '2 min ago' },
                { id: '#ORD-7233', user: 'Sarah Connor', product: 'E-Commerce UI', amount: '$129.00', status: 'Processing', date: '15 min ago' },
                { id: '#ORD-7232', user: 'Mike Ross', product: 'SaaS Starter', amount: '$89.00', status: 'Failed', date: '1 hr ago' },
                { id: '#ORD-7231', user: 'Jessica Pearson', product: 'Banking App', amount: '$199.00', status: 'Completed', date: '3 hrs ago' },
              ].map((order) => (
                <tr key={order.id} className="hover:bg-gray-50/80 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-medium text-gray-600">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">
                        {order.user.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-900">{order.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{order.product}</td>
                  <td className="px-6 py-4 font-bold text-gray-900">{order.amount}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                        order.status === 'Completed'
                          ? 'bg-green-50 text-green-700 border-green-100'
                          : order.status === 'Processing'
                            ? 'bg-blue-50 text-blue-700 border-blue-100'
                            : 'bg-red-50 text-red-700 border-red-100'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                          order.status === 'Completed'
                            ? 'bg-green-500'
                            : order.status === 'Processing'
                              ? 'bg-blue-500'
                              : 'bg-red-500'
                        }`}
                      />
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-indigo-600 transition-colors">
                      <ArrowUpRight size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
