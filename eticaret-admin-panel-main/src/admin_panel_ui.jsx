import { useState, useEffect } from 'react';
import { 
  Home, Box, FileText, BookOpen, Mail, Star, Settings, LogOut, 
  Bell, ChevronRight, Search, Plus, Trash2, Eye, 
  Edit2, UploadCloud, X, Code, CheckCircle, AlertTriangle, 
  Info, Smartphone, Server, Monitor, Image as ImageIcon, Zap, Layout, TrendingUp, TrendingDown,
  ShoppingBag, Users, Activity, CreditCard, ArrowUpRight,
  Filter, Download, MoreHorizontal, Check, RefreshCw, MessageSquare, ArrowLeft, Globe2, GripVertical, Terminal,
  Archive, Reply, Paperclip, Send, CornerUpLeft,
  ThumbsUp, Flag, MessageCircle,
  User, Lock, Key, BellRing, UserPlus, CreditCard as BillingIcon, ShieldCheck,
  Wallet,Save, XCircle,
  Type as TypeIcon, Quote, List as ListIcon, PlusCircle, AlignLeft,
  FolderPlus, FilePlus, ChevronDown, ChevronRight as ChevronRightIcon, Trash, AlertCircle,
   Library, Edit3, ArrowLeftCircle, ArrowRight, Menu
   
} from 'lucide-react';

//MOCK DATA & CONSTANTS
const CATEGORIES = {
  MOBILE_APP: { label: 'Mobile App', color: 'bg-blue-50 text-blue-700 ring-1 ring-blue-700/10', icon: Smartphone },
  WEB_TEMPLATE: { label: 'Web Template', color: 'bg-green-50 text-green-700 ring-1 ring-green-600/20', icon: Layout },
  BACKEND_API: { label: 'Backend API', color: 'bg-purple-50 text-purple-700 ring-1 ring-purple-700/10', icon: Server },
  DESKTOP_APP: { label: 'Desktop App', color: 'bg-orange-50 text-orange-700 ring-1 ring-orange-700/10', icon: Monitor },
};

const MOCK_BLOGS = [
   {
      id: 1,
      title: 'Building Scalable Fintech Apps with React',
      slug: 'building-scalable-fintech-apps',
      author: { name: 'Alex Morgan', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
      read_time: '8 min',
      category: 'Tutorial',
      status: 'Published',
      intro: 'Learn the architectural patterns for high-performance financial applications.',
      content_sections: [
         { id: 'sec1', heading: 'Introduction', type: 'paragraph', content: 'React has revolutionized the way we build financial applications...' },
         { id: 'sec2', heading: 'Key Principles', type: 'list', content: 'Security First\nPerformance Optimization\nReal-time Updates' }
      ],
      benefits: ['Scalable Architecture', 'Bank-grade Security', 'Real-time Data'],
      views: 12540,
      comments: 45,
      date: 'Oct 24, 2023',
      cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop'
   },
   {
      id: 2,
      title: 'StarterKit v2.0 Release Notes',
      slug: 'starterkit-v2-release-notes',
      author: { name: 'Sarah Connor', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
      read_time: '3 min',
      category: 'Changelog',
      status: 'Published',
      intro: 'We are excited to announce the release of StarterKit v2.0 with major performance improvements.',
      content_sections: [
         { id: 'sec1', heading: 'What\'s New', type: 'paragraph', content: 'This release focuses on developer experience and rendering speed.' }
      ],
      benefits: ['2x Faster Build Time', 'New Dashboard Components', 'TypeScript Support'],
      views: 3420,
      comments: 12,
      date: 'Nov 01, 2023',
      cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop'
   }
];

const MOCK_PRODUCTS = [
  {
    id: 1,
    title: 'FinStack Pro',
    short_description: 'Complete Fintech SaaS starter kit with banking integrations.',
    category: 'WEB_TEMPLATE',
    price: 49.00,
    discount_price: 39.00,
    rating: 4.8,
    reviews: 12,
    sales: 1240, 
    status: 'Active',
    last_updated: '2 days ago', 
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop'
  },
  {
    id: 2,
    title: 'E-Commerce Native',
    short_description: 'React Native template for clothing stores.',
    category: 'MOBILE_APP',
    price: 129.00,
    discount_price: 99.00,
    rating: 4.5,
    reviews: 8,
    sales: 856,
    status: 'Active',
    last_updated: '1 week ago',
    thumbnail: 'https://images.unsplash.com/photo-1512428559087-560fa5ce7d87?w=100&h=100&fit=crop'
  },
  {
    id: 3,
    title: 'GoLang Microservices',
    short_description: 'Production ready boilerplate for high scale systems.',
    category: 'BACKEND_API',
    price: 89.00,
    discount_price: null,
    rating: 5.0,
    reviews: 4,
    sales: 120,
    status: 'Draft',
    last_updated: 'Just now',
    thumbnail: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=100&h=100&fit=crop'
  }
];

const MOCK_DOC_PROJECTS = [
  {
    id: 'proj-1',
    name: 'FinStack Pro Documentation',
    updated: '2 hours ago',
    status: 'Published',
    sections: [
      {
        id: 'sec-1',
        title: 'Getting Started',
        pages: [
          {
            id: 'page-1',
            title: 'Introduction',
            description: 'Welcome to the FinStack documentation.',
            blocks: [{ id: 'b-1', type: 'text', content: 'Complete guide for financial dashboard integration.' }]
          }
        ]
      }
    ]
  },
  {
    id: 'proj-2',
    name: 'Mobile App API Guide',
    updated: '1 day ago',
    status: 'Draft',
    sections: [
      {
        id: 'sec-2',
        title: 'Authentication',
        pages: [
          {
            id: 'page-2',
            title: 'Login Endpoints',
            description: 'How to authenticate users.',
            blocks: [{ id: 'b-2', type: 'code', language: 'bash', content: 'POST /api/v1/auth/login' }]
          }
        ]
      }
    ]
  }
];

const MOCK_MESSAGES = [
  { 
    id: 1, 
    name: 'Alice Freeman', 
    email: 'alice@company.com', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    subject: 'Question about the Extended License', 
    preview: 'Hi team, I recently purchased the StarterKit and I was wondering if the extended license covers...',
    content: "Hi team,\n\nI recently purchased the StarterKit and I was wondering if the extended license covers multiple sub-domains for a single SaaS product? We are planning to launch separate portals for different regions.\n\nAlso, is there a discount for bulk license purchases?\n\nBest regards,\nAlice",
    date: '10:42 AM', 
    fullDate: 'Oct 24, 2023, 10:42 AM',
    unread: true,
    starred: true,
    labels: ['Support', 'Sales']
  },
  { 
    id: 2, 
    name: 'Robert Smith', 
    email: 'robert@devstudio.io', 
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    subject: 'Bug report: Dark mode flicker', 
    preview: 'I noticed a small issue when switching themes on the dashboard. It seems like the sidebar...',
    content: "Hey,\n\nI noticed a small issue when switching themes on the dashboard. It seems like the sidebar background flickers white for a split second before turning dark. \n\nI'm using Chrome v118 on macOS. Let me know if you need a screen recording.\n\nCheers,\nRob",
    date: 'Yesterday', 
    fullDate: 'Oct 23, 2023, 4:15 PM',
    unread: false,
    starred: false,
    labels: ['Bug']
  },
  { 
     id: 3, 
     name: 'Marketing Team', 
     email: 'newsletter@tools.com', 
     avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
     subject: 'Weekly Analytics Report', 
     preview: 'Your weekly summary is here. Traffic is up by 15% compared to last week...',
     content: "Here is your weekly summary.\n\nTraffic is up by 15% compared to last week. The new blog post about 'React Performance' is driving significant organic traffic.\n\nClick the attachment to view the full PDF report.\n\nRegards,\nAnalytics Bot",
     date: 'Oct 20', 
     fullDate: 'Oct 20, 2023, 9:00 AM',
     unread: false,
     starred: false,
     labels: ['Analytics']
   },
];

const MOCK_REVIEWS = [
  {
    id: 1,
    user: { name: 'Emily Parker', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    product: 'FinStack Pro',
    rating: 5,
    date: '2 hours ago',
    content: 'This starter kit saved me at least 2 months of development time. The banking integration modules are top-notch and the code structure is very clean. Highly recommended for any fintech project!',
    status: 'Published',
    likes: 24,
    replies: 1
  },
  {
    id: 2,
    user: { name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    product: 'E-Commerce Native',
    rating: 4,
    date: '1 day ago',
    content: 'Great UI components and smooth animations. I had a small issue with the payment gateway setup, but the documentation helped me resolve it quickly.',
    status: 'Pending',
    likes: 5,
    replies: 0
  },
  {
    id: 3,
    user: { name: 'Sarah Jones', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop' },
    product: 'GoLang Microservices',
    rating: 5,
    date: '3 days ago',
    content: 'The performance is incredible. Used this for a high-load project and it handles concurrency perfectly.',
    status: 'Published',
    likes: 18,
    replies: 2
  }
];

const DASHBOARD_DATA = {
  '7d': {
    revenue: '$12,450',
    revenue_trend: 12.5,
    orders: 145,
    orders_trend: 5.2,
    customers: 48,
    customers_trend: -2.1,
    growth: '+8.4%',
    chartData: [40, 65, 45, 90, 75, 85, 100], // Last 7 points
  },
  '30d': {
    revenue: '$48,200',
    revenue_trend: 8.1,
    orders: 580,
    orders_trend: 12.4,
    customers: 210,
    customers_trend: 4.5,
    growth: '+15.2%',
    chartData: [30, 45, 40, 50, 45, 60, 55, 70, 65, 80, 75, 90, 85, 100], // Simplified 30 points curve
  },
  'year': {
    revenue: '$524,800',
    revenue_trend: 24.8,
    orders: 6240,
    orders_trend: 18.2,
    customers: 1850,
    customers_trend: 10.5,
    growth: '+32.1%',
    chartData: [20, 35, 45, 40, 55, 65, 60, 75, 85, 80, 95, 100], // 12 months
  }
};

//COMPONENTS
const Button = ({ children, variant = 'primary', size = 'md', className = '', ...props }) => {
  const baseStyle = "font-medium transition-all duration-200 flex items-center justify-center gap-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-1";
  
  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base"
  };

  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm shadow-indigo-200 focus:ring-indigo-500",
    secondary: "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 focus:ring-gray-200",
    danger: "bg-white text-red-600 border border-red-100 hover:bg-red-50 focus:ring-red-200",
    ghost: "text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:ring-gray-200"
  };
  
  return <button className={`${baseStyle} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>{children}</button>;
};

const Input = ({ label, icon: Icon, error, helpText, ...props }) => (
  <div className="flex flex-col gap-1.5 w-full">
    {label && <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">{label}</label>}
    <div className="relative group">
      {Icon && <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />}
      <input 
        className={`w-full rounded-lg border ${error ? 'border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100'} bg-white px-4 py-2.5 ${Icon ? 'pl-10' : ''} text-sm focus:ring-4 outline-none transition-all placeholder:text-gray-300`}
        {...props}
      />
    </div>
    {helpText && <span className="text-xs text-gray-400">{helpText}</span>}
    {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
  </div>
);

const Badge = ({ children, colorClass, icon: Icon }) => (
  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${colorClass}`}>
    {Icon && <Icon size={12} />}
    {children}
  </span>
);

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-xl border border-gray-200 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] ${className}`}>
    {children}
  </div>
);

const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-gray-100 rounded ${className}`}></div>
);

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-6 right-6 px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 animate-slide-up z-50 border ${
      type === 'success' ? 'bg-white border-green-100 text-green-700' : 'bg-white border-red-100 text-red-700'
    }`}>
      {type === 'success' ? <div className="bg-green-100 p-1 rounded-full"><CheckCircle size={18} /></div> : <div className="bg-red-100 p-1 rounded-full"><AlertTriangle size={18} /></div>}
      <span className="font-medium text-sm">{message}</span>
    </div>
  );
};

//PAGES
const Dashboard = () => {
   const [timeRange, setTimeRange] = useState('7d');
   const [loading, setLoading] = useState(false);
   const [data, setData] = useState(DASHBOARD_DATA['7d']);

   // Simulate API fetch when filter changes
   useEffect(() => {
      setLoading(true);
      const timer = setTimeout(() => {
         setData(DASHBOARD_DATA[timeRange]);
         setLoading(false);
      }, 600);
      return () => clearTimeout(timer);
   }, [timeRange]);

   // Reusable Stat Card Component
   const StatCard = ({ title, value, trend, icon: Icon, color, delay }) => (
      <Card className={`p-5 flex flex-col justify-between hover:shadow-md transition-all duration-300 animate-slide-up`} style={{ animationDelay: delay }}>
         <div className="flex justify-between items-start mb-4">
            <div className={`p-2.5 rounded-xl ${color}`}>
               <Icon size={22} />
            </div>
            {trend && (
               <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${trend > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                  {trend > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                  {Math.abs(trend)}%
               </div>
            )}
         </div>
         <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">{title}</p>
            {loading ? (
               <Skeleton className="h-8 w-24 rounded-lg" />
            ) : (
               <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
            )}
         </div>
      </Card>
   );

   // Custom Area Chart (SVG)
   const AreaChart = ({ points }) => {
      if (!points) return null;
      const height = 200;
      const width = 1000;
      const max = Math.max(...points);
      const min = Math.min(...points);
      
      // Normalize points to fit SVG
      const normalizedPoints = points.map((p, i) => {
         const x = (i / (points.length - 1)) * width;
         const y = height - ((p - min) / (max - min)) * (height * 0.6) - 20; // Leave some padding
         return `${x},${y}`;
      });

      const pathData = `M0,${height} L${normalizedPoints.join(' L')} L${width},${height} Z`;
      const lineData = `M${normalizedPoints.join(' L')}`;

      return (
         <div className="w-full h-64 relative overflow-hidden group">
            {loading && <div className="absolute inset-0 bg-white/50 backdrop-blur-sm z-10 flex items-center justify-center"><RefreshCw className="animate-spin text-indigo-600" /></div>}
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full preserve-3d" preserveAspectRatio="none">
               <defs>
                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                     <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                  </linearGradient>
               </defs>
               <path d={pathData} fill="url(#chartGradient)" className="transition-all duration-1000 ease-in-out" />
               <path d={lineData} fill="none" stroke="#6366f1" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-all duration-1000 ease-in-out drop-shadow-sm" />
            </svg>
            {/* Tooltip Overlay (Mock) */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <div className="bg-slate-900 text-white text-xs px-2 py-1 rounded shadow-lg transform -translate-y-8">View Details</div>
            </div>
         </div>
      );
   };

   return (
      <div className="space-y-6 animate-fade-in pb-10">
         {/* Top Header */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
               <p className="text-sm text-gray-500">Overview of your business performance.</p>
            </div>
            
            <div className="flex gap-1 bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
               {[
                  { id: '7d', label: '7 Days' },
                  { id: '30d', label: '30 Days' },
                  { id: 'year', label: 'Year' }
               ].map(range => (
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

         {/* Stats Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard title="Total Revenue" value={data.revenue} trend={data.revenue_trend} icon={Wallet} color="bg-indigo-100 text-indigo-600" delay="0ms" />
            <StatCard title="Total Orders" value={data.orders} trend={data.orders_trend} icon={ShoppingBag} color="bg-blue-100 text-blue-600" delay="100ms" />
            <StatCard title="Active Customers" value={data.customers} trend={data.customers_trend} icon={Users} color="bg-orange-100 text-orange-600" delay="200ms" />
            <StatCard title="Growth Rate" value={data.growth} trend={8.4} icon={Activity} color="bg-green-100 text-green-600" delay="300ms" />
         </div>

         {/* Charts Section */}
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Revenue Chart */}
            <Card className="lg:col-span-2 p-6 overflow-hidden relative">
               <div className="flex justify-between items-center mb-6">
                  <div>
                     <h3 className="font-bold text-gray-900 text-lg">Revenue Trends</h3>
                     <p className="text-sm text-gray-500">Comparison with previous period</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs"><Download size={14} /> Report</Button>
               </div>
               <AreaChart points={data.chartData} />
            </Card>

            {/* Popular Products List */}
            <Card className="p-6 flex flex-col">
               <h3 className="font-bold text-gray-900 text-lg mb-1">Top Products</h3>
               <p className="text-sm text-gray-500 mb-6">Best selling items by volume</p>
               
               <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                  {[
                     { name: 'FinStack Pro', sales: '1,240', price: '$49', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100' },
                     { name: 'E-Commerce UI', sales: '856', price: '$129', img: 'https://images.unsplash.com/photo-1512428559087-560fa5ce7d87?w=100' },
                     { name: 'SaaS Starter', sales: '645', price: '$89', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100' },
                     { name: 'Banking App', sales: '432', price: '$199', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=100' },
                  ].map((item, idx) => (
                     <div key={idx} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer group">
                        <img src={item.img} className="w-10 h-10 rounded-lg object-cover bg-gray-100" alt="" />
                        <div className="flex-1 min-w-0">
                           <p className="font-bold text-sm text-gray-900 truncate group-hover:text-indigo-600 transition-colors">{item.name}</p>
                           <p className="text-xs text-gray-500">{item.sales} sales</p>
                        </div>
                        <span className="font-bold text-sm text-gray-900">{item.price}</span>
                     </div>
                  ))}
               </div>
               <Button variant="secondary" className="w-full mt-4 text-xs">View All Inventory</Button>
            </Card>
         </div>

         {/* Recent Orders Table */}
         <Card className="overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
               <div>
                  <h3 className="font-bold text-gray-900 text-lg">Recent Orders</h3>
                  <p className="text-sm text-gray-500">Latest transactions from your store</p>
               </div>
               <div className="flex gap-2">
                  <Button variant="secondary" size="sm"><Filter size={14}/> Filter</Button>
                  <Button variant="ghost" size="sm"><ArrowUpRight size={14}/> See All</Button>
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
                     ].map((order, idx) => (
                        <tr key={idx} className="hover:bg-gray-50/80 transition-colors">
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
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                 order.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-100' : 
                                 order.status === 'Processing' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-red-50 text-red-700 border-red-100'
                              }`}>
                                 <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                    order.status === 'Completed' ? 'bg-green-500' : 
                                    order.status === 'Processing' ? 'bg-blue-500' : 'bg-red-500'
                                 }`}></span>
                                 {order.status}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <button className="text-gray-400 hover:text-indigo-600 transition-colors"><MoreHorizontal size={16} /></button>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </Card>
      </div>
   );
};

const ProductList = ({ products, onDelete, onEdit, onAdd }) => {
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Simulate loading state
  useEffect(() => { 
     setLoading(true);
     setTimeout(() => setLoading(false), 600); 
  }, []);

  const TABS = ['All', 'Active', 'Draft', 'Archived'];

  // Filter products based on search and tabs
  const filteredProducts = products.filter(p => {
     const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
     const matchesTab = activeFilter === 'All' || p.status === activeFilter;
     return matchesSearch && matchesTab;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-gray-900">Products</h1>
           <p className="text-sm text-gray-500">Manage your product catalog and listings.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <Button variant="secondary"><Download size={18} /> Export</Button>
          <Button onClick={onAdd}><Plus size={18} /> Add Product</Button>
        </div>
      </div>

      {/* Modern Filter Tabs & Search */}
      <Card className="p-1.5 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50 border border-gray-200/60">
        <div className="flex p-1 bg-gray-200/50 rounded-lg w-full sm:w-auto overflow-x-auto">
           {TABS.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all flex-1 sm:flex-none whitespace-nowrap ${
                   activeFilter === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                 {tab}
              </button>
           ))}
        </div>
        <div className="flex gap-2 w-full sm:w-auto px-2">
           <div className="relative flex-1 sm:w-64 group">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={16} />
             <input 
               type="text" 
               placeholder="Search products..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-200 bg-white text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all" 
             />
           </div>
           <Button variant="secondary" size="sm" className="!px-3"><Filter size={16} /></Button>
        </div>
      </Card>

      {/* Enhanced Table */}
      <Card className="overflow-hidden border-t-4 border-t-indigo-500">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50/80 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase tracking-wider text-xs">Product Info</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase tracking-wider text-xs">Category</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase tracking-wider text-xs">Pricing</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase tracking-wider text-xs">Performance</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase tracking-wider text-xs">Status</th>
                <th className="px-6 py-4 font-semibold text-gray-600 uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                [1, 2, 3].map(i => (
                  <tr key={i}>
                    <td className="px-6 py-4"><div className="flex gap-4"><Skeleton className="w-12 h-12" /><div className="space-y-2"><Skeleton className="w-32 h-4" /><Skeleton className="w-48 h-3" /></div></div></td>
                    {/* ... skeletons ... */}
                    <td colSpan={5} className="px-6 py-4"><Skeleton className="w-full h-8" /></td>
                  </tr>
                ))
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="group hover:bg-gray-50/80 transition-all">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-4">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-gray-100 shadow-sm group-hover:shadow-md transition-shadow bg-gray-100">
                           {product.thumbnail ? <img src={product.thumbnail} alt="" className="w-full h-full object-cover" /> : <Box className="w-full h-full p-3 text-gray-400"/>}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{product.title}</p>
                          <p className="text-gray-500 text-xs truncate max-w-[200px] mt-0.5">{product.short_description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge 
                         colorClass={CATEGORIES[product.category]?.color || 'bg-gray-100 text-gray-800'} 
                         icon={CATEGORIES[product.category]?.icon}
                      >
                        {CATEGORIES[product.category]?.label || product.category}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900">${product.discount_price || product.price}</span>
                        {product.discount_price && <span className="text-xs text-gray-400 line-through">${product.price}</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                         <div className="flex items-center gap-1 text-gray-700 font-medium text-xs">
                           <Star size={12} className="fill-yellow-400 text-yellow-400" />
                           {product.rating || 'New'} <span className="text-gray-400 font-normal">({product.reviews || 0})</span>
                         </div>
                         <div className="text-xs text-gray-500">{product.sales || 0} Sales</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                       <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                          product.status === 'Active' 
                             ? 'bg-green-50 text-green-700 border-green-100' 
                             : 'bg-gray-100 text-gray-600 border-gray-200'
                       }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${product.status === 'Active' ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                          {product.status}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <button onClick={() => onEdit(product)} className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors" title="Edit"><Edit2 size={16} /></button>
                        <button onClick={() => onDelete(product.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete"><Trash2 size={16} /></button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                 <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                       <div className="flex flex-col items-center justify-center gap-2">
                          <Search size={32} className="text-gray-300" />
                          <p>No products found.</p>
                       </div>
                    </td>
                 </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

const ProductForm = ({ onCancel, onSave, initialData }) => {
  const [activeTab, setActiveTab] = useState(1);
  const [techInput, setTechInput] = useState('');
  const [highlightInput, setHighlightInput] = useState('');
  
  // Initialize form with existing data or defaults
  const [formData, setFormData] = useState({
    title: '',
    category: 'WEB_TEMPLATE',
    price: '',
    discount_price: '',
    version: '',
    short_description: '',
    tech: [],
    // Complex nested structures for "Mega Form" features
    tech_details: {
       file_tree: '/src\n  ├── components/\n  ├── pages/',
       requirements: [], // { label: 'Node', value: 'v18+' }
       dependencies: []  // { name: 'react', version: '^18.2' }
    },
    features_list: [], // { title: 'Fast', description: '...', icon: 'zap' }
    editor_content: {
       heading: '',
       content: '',
       highlights: [],
       callout: { title: '', content: '', type: 'info' }
    },
    thumbnailIndex: 0,
    status: 'Draft',
    ...(initialData || {})
  });

  // --- Handlers for Dynamic Lists ---

  // Tech Stack Tags
  const handleTechKeyDown = (e) => {
    if (e.key === 'Enter' && techInput) {
      e.preventDefault();
      setFormData(prev => ({ ...prev, tech: [...(prev.tech || []), techInput] }));
      setTechInput('');
    }
  };
  const removeTech = (tag) => {
    setFormData(prev => ({ ...prev, tech: prev.tech.filter(t => t !== tag) }));
  };

  // Highlights Tags
  const handleHighlightKeyDown = (e) => {
    if (e.key === 'Enter' && highlightInput) {
      e.preventDefault();
      setFormData(prev => ({ 
         ...prev, 
         editor_content: { ...prev.editor_content, highlights: [...prev.editor_content.highlights, highlightInput] } 
      }));
      setHighlightInput('');
    }
  };
  const removeHighlight = (tag) => {
    setFormData(prev => ({ 
       ...prev, 
       editor_content: { ...prev.editor_content, highlights: prev.editor_content.highlights.filter(t => t !== tag) } 
    }));
  };

  // Requirements Helper
  const addRequirement = () => {
     setFormData(prev => ({
        ...prev,
        tech_details: {
           ...prev.tech_details,
           requirements: [...prev.tech_details.requirements, { label: '', value: '' }]
        }
     }));
  };
  const updateRequirement = (index, field, value) => {
     const newReqs = [...formData.tech_details.requirements];
     newReqs[index][field] = value;
     setFormData(prev => ({ ...prev, tech_details: { ...prev.tech_details, requirements: newReqs } }));
  };
  const removeRequirement = (index) => {
     const newReqs = formData.tech_details.requirements.filter((_, i) => i !== index);
     setFormData(prev => ({ ...prev, tech_details: { ...prev.tech_details, requirements: newReqs } }));
  };

  // Features Helper
  const addFeature = () => {
     setFormData(prev => ({
        ...prev,
        features_list: [...prev.features_list, { title: '', description: '', icon: 'zap' }]
     }));
  };
  const updateFeature = (index, field, value) => {
     const newFeats = [...formData.features_list]; // FIXED: Syntax error here
     newFeats[index][field] = value;
     setFormData(prev => ({ ...prev, features_list: newFeats }));
  };
  const removeFeature = (index) => {
     setFormData(prev => ({ ...prev, features_list: prev.features_list.filter((_, i) => i !== index) }));
  };

  const handleSubmit = () => {
     if (!formData.title || !formData.price) {
        alert("Please fill in at least the Title and Price.");
        return;
     }
     onSave({
        ...formData,
        id: initialData?.id || Date.now(),
        last_updated: 'Just now',
        thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop' // Mock thumbnail
     });
  };

  const STEPS = [
    { id: 1, label: 'General Info', icon: Info, description: 'Title, price & category' },
    { id: 2, label: 'Media Gallery', icon: ImageIcon, description: 'Images & thumbnails' },
    { id: 3, label: 'Tech Specs', icon: Code, description: 'Stack, reqs & file tree' },
    { id: 4, label: 'Marketing', icon: Zap, description: 'Feature cards' },
    { id: 5, label: 'Rich Content', icon: FileText, description: 'Editor & details' }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <div>
           <h2 className="text-2xl font-bold text-gray-900">{initialData ? 'Edit Product' : 'Add New Product'}</h2>
           <p className="text-sm text-gray-500">{initialData ? `Updating: ${initialData.title}` : 'Fill in the details to create a new marketplace listing.'}</p>
        </div>
        <div className="flex gap-3">
           <Button variant="ghost" onClick={onCancel}><XCircle size={18}/> Cancel</Button>
           <Button onClick={handleSubmit}><Save size={18} /> {initialData ? 'Update Product' : 'Save Product'}</Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-8 overflow-hidden">
        {/* Left Side: Modern Stepper */}
        <div className="w-full md:w-72 flex-shrink-0 flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-y-auto pr-2 pb-2 md:pb-0">
          {STEPS.map(step => (
            <button
              key={step.id}
              onClick={() => setActiveTab(step.id)}
              className={`text-left px-4 py-3 rounded-xl transition-all flex items-start gap-3 group border min-w-[200px] md:min-w-0 ${
                activeTab === step.id 
                   ? 'bg-white border-indigo-600 ring-1 ring-indigo-600 shadow-md' 
                   : 'bg-transparent border-transparent hover:bg-white hover:border-gray-200'
              }`}
            >
              <div className={`p-2 rounded-lg shrink-0 transition-colors ${
                 activeTab === step.id ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500 group-hover:bg-indigo-50 group-hover:text-indigo-600'
              }`}>
                 <step.icon size={20} />
              </div>
              <div>
                 <p className={`font-semibold text-sm ${activeTab === step.id ? 'text-indigo-900' : 'text-gray-600'}`}>{step.label}</p>
                 <p className="text-xs text-gray-400">{step.description}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Right Side: Form Content */}
        <div className="flex-1 overflow-y-auto pr-1 pb-10">
          <Card className="p-8 min-h-full relative">
            
            {/* --- TAB 1: GENERAL --- */}
            {activeTab === 1 && (
              <div className="space-y-8 animate-slide-up">
                <div className="border-b border-gray-100 pb-4 mb-4">
                   <h3 className="text-lg font-bold text-gray-900">General Information</h3>
                   <p className="text-sm text-gray-500">Basic details regarding the product listing.</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                  <div className="col-span-2">
                     <Input 
                       label="Product Title" 
                       placeholder="e.g. FinStack Pro - Fintech Starter Kit" 
                       value={formData.title}
                       onChange={(e) => setFormData({...formData, title: e.target.value})}
                     />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Category</label>
                    <select 
                      className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      {/* Using existing categories object */}
                      <option value="WEB_TEMPLATE">Web Template</option>
                      <option value="MOBILE_APP">Mobile App</option>
                      <option value="BACKEND_API">Backend API</option>
                      <option value="DESKTOP_APP">Desktop App</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                     <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Status</label>
                     <select 
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 outline-none"
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                     >
                        <option value="Active">Active</option>
                        <option value="Draft">Draft</option>
                        <option value="Archived">Archived</option>
                     </select>
                  </div>

                  <Input label="Price ($)" type="number" placeholder="49.00" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                  <Input label="Discount Price ($)" type="number" placeholder="39.00" value={formData.discount_price} onChange={(e) => setFormData({...formData, discount_price: e.target.value})} />
                  
                  <div className="col-span-2">
                     <Input label="Version" placeholder="e.g. v1.0.0" value={formData.version} onChange={(e) => setFormData({...formData, version: e.target.value})} />
                  </div>

                  <div className="col-span-2">
                     <div className="flex flex-col gap-1.5">
                       <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Short Description</label>
                       <textarea 
                         className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none min-h-[100px]"
                         placeholder="A brief summary for the product card listing..."
                         value={formData.short_description}
                         onChange={(e) => setFormData({...formData, short_description: e.target.value})}
                       />
                       <span className="text-xs text-right text-gray-400">Max 160 characters</span>
                     </div>
                  </div>
                </div>
              </div>
            )}

            {/* --- TAB 2: MEDIA --- */}
            {activeTab === 2 && (
               <div className="space-y-8 animate-slide-up">
                 <div className="border-b border-gray-100 pb-4 mb-4">
                   <h3 className="text-lg font-bold text-gray-900">Media Management</h3>
                   <p className="text-sm text-gray-500">Upload and manage product images.</p>
                 </div>
                 <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/50 rounded-xl p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-indigo-100/50 transition-colors">
                    <UploadCloud size={32} className="text-indigo-600 mb-4" />
                    <p className="font-bold text-gray-900">Drag & Drop Images</p>
                    <p className="text-xs text-gray-500 mt-1">or click to upload (Mock)</p>
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                     {[0, 1, 2].map(i => (
                        <div key={i} className={`relative aspect-video bg-gray-100 rounded-lg overflow-hidden border-2 cursor-pointer ${formData.thumbnailIndex === i ? 'border-indigo-500' : 'border-transparent'}`} onClick={() => setFormData({...formData, thumbnailIndex: i})}>
                           <img src={`https://source.unsplash.com/random/400x300?sig=${i}`} className="w-full h-full object-cover" alt="" />
                           {formData.thumbnailIndex === i && <div className="absolute top-2 left-2 bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded">Main</div>}
                        </div>
                     ))}
                 </div>
               </div>
            )}

            {/* --- TAB 3: TECH SPECS --- */}
            {activeTab === 3 && (
              <div className="space-y-8 animate-slide-up">
                 <div className="border-b border-gray-100 pb-4 mb-4">
                   <h3 className="text-lg font-bold text-gray-900">Technical Specifications</h3>
                   <p className="text-sm text-gray-500">Define stack, file structure and requirements.</p>
                </div>
                
                {/* Tech Tags */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Tech Stack</label>
                  <div className="flex flex-wrap gap-2 p-3 border border-gray-200 rounded-lg min-h-[50px] bg-white focus-within:border-indigo-500">
                    {(formData.tech || []).map(t => (
                      <span key={t} className="bg-slate-800 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 shadow-sm">
                        {t} <button onClick={() => removeTech(t)}><X size={12}/></button>
                      </span>
                    ))}
                    <input className="flex-1 outline-none text-sm min-w-[100px] bg-transparent" placeholder="Type & Enter..." value={techInput} onChange={(e) => setTechInput(e.target.value)} onKeyDown={handleTechKeyDown} />
                  </div>
                </div>

                {/* File Tree */}
                <div className="flex flex-col gap-1.5">
                   <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">File Tree Structure</label>
                   <textarea 
                     className="w-full rounded-lg bg-slate-900 text-green-400 font-mono text-sm p-4 min-h-[150px] outline-none"
                     value={formData.tech_details.file_tree}
                     onChange={(e) => setFormData({...formData, tech_details: {...formData.tech_details, file_tree: e.target.value}})}
                   />
                </div>

                {/* System Requirements Dynamic List */}
                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                   <div className="flex justify-between items-center mb-3">
                      <h4 className="text-sm font-bold text-gray-900">System Requirements</h4>
                      <Button size="sm" variant="secondary" onClick={addRequirement} className="h-7 text-xs">+ Add</Button>
                   </div>
                   <div className="space-y-2">
                      {(formData.tech_details?.requirements || []).map((req, idx) => (
                         <div key={idx} className="flex gap-2">
                            <input className="flex-1 text-sm border border-gray-200 rounded px-2 py-1.5" placeholder="Label (e.g. Node.js)" value={req.label} onChange={(e) => updateRequirement(idx, 'label', e.target.value)} />
                            <input className="flex-1 text-sm border border-gray-200 rounded px-2 py-1.5" placeholder="Value (e.g. v18+)" value={req.value} onChange={(e) => updateRequirement(idx, 'value', e.target.value)} />
                            <button onClick={() => removeRequirement(idx)} className="text-red-400 hover:text-red-600"><Trash2 size={16}/></button>
                         </div>
                      ))}
                      {(formData.tech_details?.requirements || []).length === 0 && <p className="text-xs text-gray-400 italic">No requirements added.</p>}
                   </div>
                </div>
              </div>
            )}
            
            {/* --- TAB 4: MARKETING --- */}
            {activeTab === 4 && (
               <div className="space-y-8 animate-slide-up">
                  <div className="border-b border-gray-100 pb-4 mb-4 flex justify-between items-center">
                     <div>
                        <h3 className="text-lg font-bold text-gray-900">Marketing Features</h3>
                        <p className="text-sm text-gray-500">Highlight key features with cards.</p>
                     </div>
                     <Button onClick={addFeature}><Plus size={16}/> Add Feature</Button>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                     {(formData.features_list || []).map((feat, idx) => (
                        <Card key={idx} className="p-4 flex gap-4 items-start relative group">
                           <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
                              <Zap size={20} />
                           </div>
                           <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
                              <Input placeholder="Feature Title (e.g. Fast Performance)" value={feat.title} onChange={(e) => updateFeature(idx, 'title', e.target.value)} />
                              <Input placeholder="Description" value={feat.description} onChange={(e) => updateFeature(idx, 'description', e.target.value)} />
                           </div>
                           <button onClick={() => removeFeature(idx)} className="text-gray-400 hover:text-red-500 p-1"><X size={16}/></button>
                        </Card>
                     ))}
                     {(formData.features_list || []).length === 0 && (
                        <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-xl text-gray-400">
                           No features added yet. Click "Add Feature" to start.
                        </div>
                     )}
                  </div>
               </div>
            )}

            {/* --- TAB 5: RICH CONTENT --- */}
            {activeTab === 5 && (
               <div className="space-y-8 animate-slide-up">
                  <div className="border-b border-gray-100 pb-4 mb-4">
                     <h3 className="text-lg font-bold text-gray-900">Rich Content Editor</h3>
                     <p className="text-sm text-gray-500">Create the detailed product description.</p>
                  </div>

                  <Input 
                     label="Main Heading" 
                     placeholder="e.g. The Ultimate Dashboard Kit"
                     value={formData.editor_content.heading}
                     onChange={(e) => setFormData(prev => ({...prev, editor_content: {...prev.editor_content, heading: e.target.value}}))}
                  />

                  {/* Highlights Tags */}
                  <div className="flex flex-col gap-1.5">
                     <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Highlights (Bullet Points)</label>
                     <div className="flex flex-wrap gap-2 p-3 border border-gray-200 rounded-lg min-h-[50px] bg-white focus-within:border-indigo-500">
                        {(formData.editor_content?.highlights || []).map(h => (
                           <span key={h} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5">
                              {h} <button onClick={() => removeHighlight(h)}><X size={12}/></button>
                           </span>
                        ))}
                        <input className="flex-1 outline-none text-sm min-w-[150px] bg-transparent" placeholder="Type & Enter to add point..." value={highlightInput} onChange={(e) => setHighlightInput(e.target.value)} onKeyDown={handleHighlightKeyDown} />
                     </div>
                  </div>

                  {/* Callout Builder */}
                  <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                     <h4 className="text-sm font-bold text-blue-900 mb-3">Special Callout Box</h4>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input 
                           placeholder="Callout Title" 
                           value={formData.editor_content.callout.title}
                           onChange={(e) => setFormData(prev => ({...prev, editor_content: {...prev.editor_content, callout: {...prev.editor_content.callout, title: e.target.value}}}))}
                        />
                        <select 
                           className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500"
                           value={formData.editor_content.callout.type}
                           onChange={(e) => setFormData(prev => ({...prev, editor_content: {...prev.editor_content, callout: {...prev.editor_content.callout, type: e.target.value}}}))}
                        >
                           <option value="info">Info (Blue)</option>
                           <option value="warning">Warning (Yellow)</option>
                           <option value="success">Success (Green)</option>
                        </select>
                        <div className="col-span-2">
                           <textarea 
                              className="w-full border border-gray-200 rounded-lg p-2 text-sm outline-none focus:border-indigo-500 min-h-[60px]"
                              placeholder="Callout content..."
                              value={formData.editor_content.callout.content}
                              onChange={(e) => setFormData(prev => ({...prev, editor_content: {...prev.editor_content, callout: {...prev.editor_content.callout, content: e.target.value}}}))}
                           />
                        </div>
                     </div>
                  </div>

                  {/* Rich Text Area */}
                  <div className="flex flex-col gap-1.5">
                     <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Main Content</label>
                     <div className="border border-gray-200 rounded-lg overflow-hidden">
                        <div className="bg-gray-50 border-b border-gray-200 px-3 py-2 flex gap-2">
                           <button className="p-1 hover:bg-gray-200 rounded font-bold">B</button>
                           <button className="p-1 hover:bg-gray-200 rounded italic">I</button>
                           <div className="w-px bg-gray-300 mx-1"></div>
                           <button className="p-1 hover:bg-gray-200 rounded text-xs">H1</button>
                           <button className="p-1 hover:bg-gray-200 rounded text-xs">H2</button>
                        </div>
                        <textarea 
                           className="w-full p-4 min-h-[300px] outline-none text-gray-700 leading-relaxed resize-none" 
                           placeholder="Write your rich description here..."
                           value={formData.editor_content.content}
                           onChange={(e) => setFormData(prev => ({...prev, editor_content: {...prev.editor_content, content: e.target.value}}))}
                        />
                     </div>
                  </div>
               </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

const DocumentationBuilder = ({ docs, setDocs }) => {
  const [view, setView] = useState('list'); // 'list' | 'editor'
  const [currentProject, setCurrentProject] = useState(null);

  // --- Internal Editor State (Lifted from previous version) ---
  // These will be initialized when opening a project
  const [activePageId, setActivePageId] = useState(null);
  const [expandedSections, setExpandedSections] = useState({});
  const [editingTitle, setEditingTitle] = useState(null);
  const [tempTitle, setTempTitle] = useState('');
  
  // Local state for the project being edited (to avoid immediate global saves)
  const [editorSections, setEditorSections] = useState([]);

  // --- HANDLERS: LIST VIEW ---
  
  const handleAddNewProject = () => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name: 'Untitled Documentation',
      updated: 'Just now',
      status: 'Draft',
      sections: [
        { 
          id: `sec-${Date.now()}`, 
          title: 'Introduction', 
          pages: [
             { id: `page-${Date.now()}`, title: 'Welcome', description: '', blocks: [] }
          ] 
        }
      ]
    };
    openEditor(newProject);
  };

  const openEditor = (project) => {
    setCurrentProject(project);
    setEditorSections(project.sections); // Initialize editor with project data
    
    // Set initial active page
    if (project.sections.length > 0 && project.sections[0].pages.length > 0) {
       setActivePageId(project.sections[0].pages[0].id);
       setExpandedSections({ [project.sections[0].id]: true });
    } else {
       setActivePageId(null);
    }
    
    setView('editor');
  };

  const handleDeleteProject = (id, e) => {
    e.stopPropagation();
    if (window.confirm('Delete this documentation project?')) {
      setDocs(docs.filter(d => d.id !== id));
    }
  };

  const saveProject = () => {
    if (currentProject) {
       const updatedProject = {
          ...currentProject,
          sections: editorSections,
          updated: 'Just now'
       };
       
       // Update list: if exists replace, else add
       const exists = docs.find(d => d.id === updatedProject.id);
       if (exists) {
          setDocs(docs.map(d => d.id === updatedProject.id ? updatedProject : d));
       } else {
          setDocs([updatedProject, ...docs]);
       }
    }
    setView('list');
    setCurrentProject(null);
  };

  // --- HANDLERS: EDITOR VIEW (Logic from previous version) ---
  
  const getActiveData = () => {
    for (const section of editorSections) {
      const page = section.pages.find(p => p.id === activePageId);
      if (page) return { section, page };
    }
    return { section: null, page: null };
  };
  const { section: activeSection, page: activePage } = getActiveData();

  // ... (Keep existing helper functions but update them to use setEditorSections instead of setDocs) ...
  const toggleSection = (secId) => setExpandedSections(prev => ({...prev, [secId]: !prev[secId]}));
  
  const addSection = () => {
    const newSec = { id: `sec-${Date.now()}`, title: 'New Section', pages: [] };
    setEditorSections([...editorSections, newSec]);
    setExpandedSections(prev => ({...prev, [newSec.id]: true}));
  };

  const deleteSection = (secId) => {
    if (window.confirm('Delete section?')) {
      setEditorSections(editorSections.filter(s => s.id !== secId));
      if (activeSection?.id === secId) setActivePageId(null);
    }
  };

  const addPage = (secId) => {
    const newPage = { id: `page-${Date.now()}`, title: 'Untitled', description: '', blocks: [] };
    setEditorSections(editorSections.map(s => s.id === secId ? { ...s, pages: [...s.pages, newPage] } : s));
    setActivePageId(newPage.id);
    setExpandedSections(prev => ({...prev, [secId]: true}));
  };

  const deletePage = (secId, pageId) => {
     if (window.confirm('Delete page?')) {
        setEditorSections(editorSections.map(s => s.id === secId ? { ...s, pages: s.pages.filter(p => p.id !== pageId) } : s));
        if (activePageId === pageId) setActivePageId(null);
     }
  };

  // Renaming Logic
  const startRenaming = (type, id, currentTitle) => { setEditingTitle({ type, id }); setTempTitle(currentTitle); };
  const saveRename = () => {
    if (!editingTitle) return;
    const { type, id } = editingTitle;
    if (type === 'section') {
      setEditorSections(editorSections.map(s => s.id === id ? { ...s, title: tempTitle } : s));
    } else {
      setEditorSections(editorSections.map(s => ({ ...s, pages: s.pages.map(p => p.id === id ? { ...p, title: tempTitle } : p) })));
    }
    setEditingTitle(null);
  };

  // Block Logic
  const updatePageMeta = (field, value) => {
    setEditorSections(editorSections.map(s => s.id === activeSection.id ? { ...s, pages: s.pages.map(p => p.id === activePageId ? { ...p, [field]: value } : p) } : s));
  };
  const addBlock = (type) => {
    const newBlock = { id: `b-${Date.now()}`, type, content: '', variant: type === 'alert' ? 'info' : undefined, language: type === 'code' ? 'javascript' : undefined };
    setEditorSections(editorSections.map(s => s.id === activeSection.id ? { ...s, pages: s.pages.map(p => p.id === activePageId ? { ...p, blocks: [...p.blocks, newBlock] } : p) } : s));
  };
  const updateBlock = (blockId, field, value) => {
    setEditorSections(editorSections.map(s => s.id === activeSection.id ? { ...s, pages: s.pages.map(p => p.id === activePageId ? { ...p, blocks: p.blocks.map(b => b.id === blockId ? { ...b, [field]: value } : b) } : p) } : s));
  };
  const removeBlock = (blockId) => {
    setEditorSections(editorSections.map(s => s.id === activeSection.id ? { ...s, pages: s.pages.map(p => p.id === activePageId ? { ...p, blocks: p.blocks.filter(b => b.id !== blockId) } : p) } : s));
  };
  const moveBlock = (blockId, dir) => {
     const blocks = activePage.blocks; const idx = blocks.findIndex(b => b.id === blockId);
     if ((dir === -1 && idx === 0) || (dir === 1 && idx === blocks.length - 1)) return;
     const newBlocks = [...blocks]; const temp = newBlocks[idx]; newBlocks[idx] = newBlocks[idx + dir]; newBlocks[idx + dir] = temp;
     setEditorSections(editorSections.map(s => s.id === activeSection.id ? { ...s, pages: s.pages.map(p => p.id === activePageId ? { ...p, blocks: newBlocks } : p) } : s));
  };

  // --- RENDER VIEW SWITCHER ---
  if (view === 'list') {
    return (
      <div className="space-y-6 animate-fade-in">
         {/* List Header */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-900">Documentation</h1>
               <p className="text-sm text-gray-500">Manage documentation for all your products.</p>
            </div>
            <Button onClick={handleAddNewProject}><PlusCircle size={18} /> Add Documentation</Button>
         </div>

         {/* Projects Grid */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {docs.map(doc => (
               <Card key={doc.id} className="group relative overflow-hidden hover:shadow-md transition-all cursor-pointer border-l-4 border-l-indigo-500" onClick={() => openEditor(doc)}>
                  <div className="p-6">
                     <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                           <Library size={24} />
                        </div>
                        <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${doc.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                           {doc.status}
                        </div>
                     </div>
                     <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-indigo-600 transition-colors">{doc.name}</h3>
                     <p className="text-xs text-gray-500 mb-4">Last updated {doc.updated}</p>
                     
                     <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                        <div className="text-xs text-gray-400 font-medium">
                           {doc.sections?.length || 0} Sections
                        </div>
                        <div className="flex gap-2">
                           <button onClick={(e) => { e.stopPropagation(); openEditor(doc); }} className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"><Edit3 size={16}/></button>
                           <button onClick={(e) => handleDeleteProject(doc.id, e)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"><Trash size={16}/></button>
                        </div>
                     </div>
                  </div>
               </Card>
            ))}
            
            {/* Empty State / Add New Card */}
            <button onClick={handleAddNewProject} className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-indigo-50/50 transition-all group h-full min-h-[200px]">
               <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <PlusCircle size={24} className="text-gray-400 group-hover:text-indigo-500"/>
               </div>
               <span className="font-medium text-gray-600 group-hover:text-indigo-700">Create New Project</span>
            </button>
         </div>
      </div>
    );
  }

  // --- EDITOR VIEW RENDER ---
  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in">
       {/* Top Bar for Editor */}
       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 pb-2 border-b border-gray-200 gap-4">
          <div className="flex items-center gap-4 w-full sm:w-auto">
             <button onClick={() => setView('list')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors shrink-0">
                <ArrowLeftCircle size={20} /> Back to Projects
             </button>
             <div className="h-6 w-px bg-gray-300 shrink-0"></div>
             <div className="flex-1 sm:flex-none">
                <input 
                   className="font-bold text-gray-900 bg-transparent border-none outline-none focus:ring-0 text-lg w-full"
                   value={currentProject?.name}
                   onChange={(e) => setCurrentProject({...currentProject, name: e.target.value})}
                />
             </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto justify-end">
             <Button variant="secondary" onClick={() => setView('list')}>Cancel</Button>
             <Button onClick={saveProject}><Save size={16} /> Save Project</Button>
          </div>
       </div>

       {/* Existing Editor Layout */}
       <div className="flex flex-col md:flex-row flex-1 gap-6 overflow-hidden">
          {/* LEFT SIDEBAR: NAVIGATION TREE */}
          <Card className={`w-full md:w-72 flex flex-col overflow-hidden border-r-0 ${activePageId ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
              <h3 className="font-bold text-gray-700 text-sm">Structure</h3>
              <button onClick={addSection} className="text-indigo-600 hover:bg-indigo-50 p-1.5 rounded" title="Add Section"><FolderPlus size={16}/></button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {editorSections.map(section => (
                <div key={section.id} className="mb-2">
                  <div className="group flex items-center gap-1 px-2 py-1.5 rounded hover:bg-gray-50 text-gray-700">
                    <button onClick={() => toggleSection(section.id)} className="p-0.5 text-gray-400 hover:text-gray-600">
                      {expandedSections[section.id] ? <ChevronDown size={14}/> : <ChevronRightIcon size={14}/>}
                    </button>
                    {editingTitle?.id === section.id && editingTitle.type === 'section' ? (
                      <input autoFocus className="flex-1 bg-white border border-indigo-300 rounded px-1 text-xs outline-none" value={tempTitle} onChange={e => setTempTitle(e.target.value)} onBlur={saveRename} onKeyDown={e => e.key === 'Enter' && saveRename()} />
                    ) : (
                      <span className="flex-1 text-xs font-bold uppercase tracking-wide cursor-pointer" onDoubleClick={() => startRenaming('section', section.id, section.title)}>{section.title}</span>
                    )}
                    <div className="hidden group-hover:flex items-center gap-1">
                      <button onClick={() => addPage(section.id)} className="text-gray-400 hover:text-indigo-600"><FilePlus size={14}/></button>
                      <button onClick={() => deleteSection(section.id)} className="text-gray-400 hover:text-red-600"><Trash size={14}/></button>
                    </div>
                  </div>
                  {expandedSections[section.id] && (
                    <div className="ml-2 pl-2 border-l border-gray-100 space-y-0.5 mt-1">
                      {section.pages.map(page => (
                        <div key={page.id} className={`group flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer text-sm transition-all ${activePageId === page.id ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`} onClick={() => setActivePageId(page.id)}>
                          <FileText size={14} className={activePageId === page.id ? 'text-indigo-500' : 'text-gray-400'}/>
                          {editingTitle?.id === page.id && editingTitle.type === 'page' ? (
                            <input autoFocus className="flex-1 bg-white border border-indigo-300 rounded px-1 text-sm outline-none" value={tempTitle} onChange={e => setTempTitle(e.target.value)} onBlur={saveRename} onKeyDown={e => e.key === 'Enter' && saveRename()} onClick={e => e.stopPropagation()} />
                          ) : (
                            <span className="flex-1 truncate" onDoubleClick={(e) => { e.stopPropagation(); startRenaming('page', page.id, page.title); }}>{page.title}</span>
                          )}
                          <button onClick={(e) => { e.stopPropagation(); deletePage(section.id, page.id); }} className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500"><Trash size={14}/></button>
                        </div>
                      ))}
                      {section.pages.length === 0 && <div className="text-[10px] text-gray-400 px-4 py-1 italic">No pages yet</div>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* RIGHT CONTENT: BLOCK EDITOR */}
          <Card className={`flex-1 flex flex-col overflow-hidden relative ${!activePageId ? 'hidden md:flex' : 'flex'}`}>
            {activePage ? (
              <>
                <div className="h-14 border-b border-gray-100 flex justify-between items-center px-8 bg-white/80 backdrop-blur-sm z-10">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <button onClick={() => setActivePageId(null)} className="md:hidden mr-2 text-gray-500"><ArrowLeft size={20}/></button>
                    <span className="font-medium text-gray-900">{activeSection?.title}</span><ChevronRightIcon size={14} /><span>{activePage.title}</span></div>
                  <div className="flex gap-2"><span className="text-xs text-gray-300 flex items-center gap-1"><Check size={12}/> Editing</span></div>
                </div>
                <div className="flex-1 overflow-y-auto p-8 sm:p-12 custom-scrollbar">
                  <div className="max-w-3xl mx-auto space-y-8">
                    <div className="space-y-2 mb-8 group">
                      <input className="w-full text-4xl font-extrabold text-gray-900 placeholder:text-gray-300 border-none outline-none bg-transparent" placeholder="Page Title" value={activePage.title} onChange={(e) => updatePageMeta('title', e.target.value)} />
                      <input className="w-full text-lg text-gray-500 placeholder:text-gray-300 border-none outline-none bg-transparent" placeholder="Add a brief description..." value={activePage.description} onChange={(e) => updatePageMeta('description', e.target.value)} />
                    </div>
                    <div className="space-y-4">
                      {activePage.blocks.map((block) => (
                        <div key={block.id} className="group relative -ml-10 pl-10 transition-all">
                          <div className="absolute left-0 top-1.5 opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                            <div className="flex flex-col"><button onClick={() => moveBlock(block.id, -1)} className="p-0.5 text-gray-300 hover:text-indigo-500"><ChevronDown size={12} className="rotate-180"/></button><button onClick={() => moveBlock(block.id, 1)} className="p-0.5 text-gray-300 hover:text-indigo-500"><ChevronDown size={12}/></button></div>
                            <button className="p-1 text-gray-300 hover:text-gray-600 cursor-grab active:cursor-grabbing"><GripVertical size={14}/></button>
                            <button onClick={() => removeBlock(block.id)} className="p-1 text-gray-300 hover:text-red-500"><Trash size={14}/></button>
                          </div>
                          {block.type === 'text' && <textarea className="w-full resize-none outline-none text-gray-700 leading-relaxed bg-transparent focus:bg-gray-50 rounded p-2 -ml-2 transition-colors border border-transparent focus:border-gray-100" rows={Math.max(2, block.content.split('\n').length)} placeholder="Type text here..." value={block.content} onChange={(e) => updateBlock(block.id, 'content', e.target.value)} />}
                          {block.type === 'code' && <div className="rounded-lg overflow-hidden border border-gray-200 shadow-sm bg-slate-900 my-2"><div className="flex justify-between items-center px-4 py-1.5 bg-slate-950/50 border-b border-white/5"><div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-500/80"/><div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"/><div className="w-2.5 h-2.5 rounded-full bg-green-500/80"/></div><select className="bg-transparent text-[10px] text-gray-400 outline-none font-mono uppercase cursor-pointer hover:text-white" value={block.language} onChange={(e) => updateBlock(block.id, 'language', e.target.value)}><option value="javascript">JS</option><option value="bash">BASH</option><option value="html">HTML</option></select></div><textarea className="w-full bg-transparent p-4 font-mono text-sm text-green-400 outline-none resize-none min-h-[100px]" value={block.content} onChange={(e) => updateBlock(block.id, 'content', e.target.value)} placeholder="// Write code here..." /></div>}
                          {block.type === 'alert' && <div className={`flex gap-3 p-4 rounded-lg border my-2 ${block.variant === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-900' : block.variant === 'danger' ? 'bg-red-50 border-red-200 text-red-900' : 'bg-blue-50 border-blue-200 text-blue-900'}`}><div className="mt-1">{block.variant === 'warning' ? <AlertTriangle size={18}/> : <AlertCircle size={18}/>}</div><div className="flex-1 space-y-2"><div className="flex gap-2 mb-1">{['info', 'warning', 'danger'].map(v => <button key={v} onClick={() => updateBlock(block.id, 'variant', v)} className={`w-3 h-3 rounded-full border ${block.variant === v ? 'ring-2 ring-offset-1 ring-gray-300' : 'opacity-50'} ${v === 'info' ? 'bg-blue-500' : v === 'warning' ? 'bg-amber-500' : 'bg-red-500'}`} />)}</div><textarea className="w-full bg-transparent resize-none outline-none text-sm font-medium" rows={2} placeholder="Alert message..." value={block.content} onChange={(e) => updateBlock(block.id, 'content', e.target.value)} /></div></div>}
                        </div>
                      ))}
                    </div>
                    <div className="py-8 border-t border-gray-100 mt-8 group"><div className="flex justify-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity"><Button variant="secondary" size="sm" onClick={() => addBlock('text')}><TypeIcon size={14}/> Text</Button><Button variant="secondary" size="sm" onClick={() => addBlock('code')}><Terminal size={14}/> Code</Button><Button variant="secondary" size="sm" onClick={() => addBlock('alert')}><AlertTriangle size={14}/> Alert</Button></div></div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-gray-400"><div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4"><BookOpen size={32} className="text-gray-300" /></div><p className="font-medium text-gray-900">No Page Selected</p><p className="text-sm">Select a page from the sidebar to start editing.</p></div>
            )}
          </Card>
       </div>
    </div>
  );
};

const Messages = () => {
  // Local state for messages to handle updates (read, delete, star)
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [selectedId, setSelectedId] = useState(1);
  const [activeTab, setActiveTab] = useState('all'); // all, unread, starred
  const [searchQuery, setSearchQuery] = useState('');
  const [replyText, setReplyText] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Derived state
  const filteredMessages = messages.filter(msg => {
     const matchesTab = 
        activeTab === 'all' ? true :
        activeTab === 'unread' ? msg.unread :
        activeTab === 'starred' ? msg.starred : true;
     
     const matchesSearch = 
        msg.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        msg.subject.toLowerCase().includes(searchQuery.toLowerCase());

     return matchesTab && matchesSearch;
  });

  const selectedMsg = messages.find(m => m.id === selectedId) || null;

  // Actions
  const handleSelectMessage = (id) => {
     setSelectedId(id);
     // Mark as read
     setMessages(prev => prev.map(m => m.id === id ? { ...m, unread: false } : m));
  };

  const toggleStar = (id, e) => {
     e.stopPropagation();
     setMessages(prev => prev.map(m => m.id === id ? { ...m, starred: !m.starred } : m));
  };

  const handleDelete = (id, e) => {
     if (e) e.stopPropagation();
     if (window.confirm("Delete this conversation?")) {
        const remaining = messages.filter(m => m.id !== id);
        setMessages(remaining);
        if (selectedId === id && remaining.length > 0) setSelectedId(remaining[0].id);
        if (remaining.length === 0) setSelectedId(null);
     }
  };

  const handleMarkUnread = (id) => {
     setMessages(prev => prev.map(m => m.id === id ? { ...m, unread: !m.unread } : m));
  };

  const handleSendReply = () => {
     if (!replyText.trim()) return;
     setIsSending(true);
     setTimeout(() => {
        setIsSending(false);
        setReplyText('');
        alert("Reply sent successfully!"); // In real app, use Toast
     }, 1000);
  };

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-140px)] gap-6 animate-fade-in">
       {/* LEFT SIDEBAR: Message List */}
       <Card className={`w-full md:w-96 flex flex-col overflow-hidden border-r-0 flex-shrink-0 ${selectedMsg ? 'hidden md:flex' : 'flex'}`}>
          {/* Header & Search */}
          <div className="p-4 border-b border-gray-100 space-y-4">
             <div className="flex justify-between items-center">
                <h2 className="font-bold text-xl text-gray-900">Inbox</h2>
                <div className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded-full">
                   {messages.length} messages
                </div>
             </div>
             <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:bg-white transition-all placeholder:text-gray-400" 
                  placeholder="Search emails..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
             </div>
             {/* Filter Tabs */}
             <div className="flex gap-1 bg-gray-100/50 p-1 rounded-lg">
                {['all', 'unread', 'starred'].map(tab => (
                   <button 
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`flex-1 py-1.5 text-xs font-semibold capitalize rounded-md transition-all ${
                         activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                      }`}
                   >
                      {tab}
                   </button>
                ))}
             </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto">
             {filteredMessages.length > 0 ? filteredMessages.map(msg => (
                <div 
                   key={msg.id}
                   onClick={() => handleSelectMessage(msg.id)}
                   className={`p-4 border-b border-gray-50 cursor-pointer transition-all hover:bg-gray-50 group ${
                      selectedId === msg.id ? 'bg-indigo-50/60 border-indigo-100' : ''
                   }`}
                >
                   <div className="flex justify-between items-start mb-1">
                      <div className="flex items-center gap-2">
                         {msg.unread && <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />}
                         <span className={`text-sm truncate max-w-[120px] ${msg.unread ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                            {msg.name}
                         </span>
                      </div>
                      <span className={`text-xs ${msg.unread ? 'text-blue-600 font-medium' : 'text-gray-400'}`}>
                         {msg.date}
                      </span>
                   </div>
                   <h4 className={`text-sm mb-1 truncate ${msg.unread ? 'font-bold text-gray-900' : 'font-medium text-gray-800'}`}>
                      {msg.subject}
                   </h4>
                   <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                      {msg.preview}
                   </p>
                   
                   {/* Labels & Actions on Hover */}
                   <div className="mt-2 flex items-center justify-between">
                      <div className="flex gap-1">
                         {msg.labels.map(label => (
                            <span key={label} className="text-[10px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded font-medium border border-gray-200">
                               {label}
                            </span>
                         ))}
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                         <button onClick={(e) => toggleStar(msg.id, e)} className={`text-gray-400 hover:text-yellow-500 transition-colors ${msg.starred ? 'text-yellow-500 opacity-100' : ''}`}>
                            <Star size={14} fill={msg.starred ? "currentColor" : "none"} />
                         </button>
                         <button onClick={(e) => handleDelete(msg.id, e)} className="text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 size={14} />
                         </button>
                      </div>
                   </div>
                </div>
             )) : (
                <div className="p-8 text-center text-gray-400 text-sm">No messages found.</div>
             )}
          </div>
       </Card>

       {/* RIGHT CONTENT: Message Detail */}
       <Card className={`flex-1 flex flex-col overflow-hidden relative shadow-sm ${!selectedMsg ? 'hidden md:flex' : 'flex'}`}>
          {selectedMsg ? (
             <>
                {/* Detail Toolbar */}
                <div className="h-16 border-b border-gray-100 flex justify-between items-center px-4 sm:px-6 bg-white shrink-0 gap-2">
                   <div className="flex gap-2 items-center overflow-x-auto no-scrollbar">
                      <button onClick={() => setSelectedId(null)} className="md:hidden mr-2 text-gray-500 shrink-0"><ArrowLeft size={20}/></button>
                      <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-900 shrink-0" title="Archive"><Archive size={18}/></Button>
                      <Button variant="ghost" size="sm" className="text-gray-500 hover:text-red-600 shrink-0" title="Delete" onClick={() => handleDelete(selectedMsg.id)}><Trash2 size={18}/></Button>
                      <div className="w-px h-6 bg-gray-200 mx-1 shrink-0"></div>
                      <Button variant="ghost" size="sm" className={`text-gray-500 hover:text-gray-900 shrink-0 ${selectedMsg.unread ? 'bg-gray-100' : ''}`} title="Mark as unread" onClick={() => handleMarkUnread(selectedMsg.id)}><Mail size={18}/></Button>
                      <Button variant="ghost" size="sm" className={`text-gray-500 hover:text-yellow-500 shrink-0 ${selectedMsg.starred ? 'text-yellow-500' : ''}`} title="Star" onClick={(e) => toggleStar(selectedMsg.id, e)}>
                         <Star size={18} fill={selectedMsg.starred ? "currentColor" : "none"}/>
                      </Button>
                   </div>
                   <div className="flex items-center gap-3 text-gray-400 shrink-0">
                      <span className="text-xs font-medium hidden sm:block">1 of {filteredMessages.length}</span>
                      <div className="flex">
                         <button className="p-1 hover:bg-gray-100 rounded"><ChevronRightIcon size={20} className="rotate-180" /></button>
                         <button className="p-1 hover:bg-gray-100 rounded"><ChevronRightIcon size={20} /></button>
                      </div>
                   </div>
                </div>

                {/* Message Content Scrollable Area */}
                <div className="flex-1 overflow-y-auto p-8">
                   {/* Subject Header */}
                   <div className="mb-8">
                      <div className="flex justify-between items-start mb-6">
                         <h1 className="text-2xl font-bold text-gray-900 leading-tight">{selectedMsg.subject}</h1>
                         <div className="flex gap-2">
                            <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-semibold">Inbox</span>
                            {selectedMsg.labels.map(l => <span key={l} className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-semibold">{l}</span>)}
                         </div>
                      </div>

                      {/* Sender Info */}
                      <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                         <div className="flex items-center gap-4">
                            <img src={selectedMsg.avatar} className="w-12 h-12 rounded-full object-cover border border-gray-100" alt="" />
                            <div>
                               <div className="font-bold text-gray-900 text-lg">{selectedMsg.name}</div>
                               <div className="text-xs text-gray-500 flex items-center gap-1">
                                  &lt;{selectedMsg.email}&gt;
                                  <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                  <span>to me</span>
                               </div>
                            </div>
                         </div>
                         <div className="text-sm text-gray-500 font-medium">
                            {selectedMsg.fullDate}
                         </div>
                      </div>
                   </div>

                   {/* Body */}
                   <div className="prose prose-sm max-w-none text-gray-800 leading-relaxed whitespace-pre-line mb-10 text-base">
                      {selectedMsg.content}
                   </div>

                   {/* Attachments (Static Mock) */}
                   <div className="mb-8 pt-6 border-t border-gray-50">
                      <h5 className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">2 Attachments</h5>
                      <div className="flex gap-4">
                         <div className="group relative w-32 aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-200 cursor-pointer hover:border-indigo-300 transition-colors">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-300 group-hover:text-indigo-500 group-hover:scale-110 transition-all">
                               <ImageIcon size={32} />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 p-2 text-[10px] font-medium truncate backdrop-blur-sm">
                               screenshot_v1.png
                            </div>
                         </div>
                         <div className="group relative w-32 aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-200 cursor-pointer hover:border-indigo-300 transition-colors">
                            <div className="absolute inset-0 flex items-center justify-center text-gray-300 group-hover:text-indigo-500 group-hover:scale-110 transition-all">
                               <FilePlus size={32} />
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 p-2 text-[10px] font-medium truncate backdrop-blur-sm">
                               invoice_920.pdf
                            </div>
                         </div>
                      </div>
                   </div>
                </div>

                {/* Reply Area (Sticky Bottom) */}
                <div className="p-6 bg-gray-50 border-t border-gray-200">
                   <div className="bg-white border border-gray-200 rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-indigo-100 focus-within:border-indigo-400 transition-all">
                      <div className="flex items-center gap-2 p-2 border-b border-gray-100">
                         <button className="p-1.5 text-gray-400 hover:text-gray-700 rounded hover:bg-gray-100"><CornerUpLeft size={16}/></button>
                         <button className="p-1.5 text-gray-400 hover:text-gray-700 rounded hover:bg-gray-100"><TypeIcon size={16}/></button>
                         <button className="p-1.5 text-gray-400 hover:text-gray-700 rounded hover:bg-gray-100"><Paperclip size={16}/></button>
                      </div>
                      <textarea 
                         className="w-full p-4 text-sm outline-none min-h-[80px] resize-none"
                         placeholder={`Reply to ${selectedMsg.name}...`}
                         value={replyText}
                         onChange={(e) => setReplyText(e.target.value)}
                      />
                      <div className="flex justify-between items-center p-2">
                         <div className="flex gap-2"></div>
                         <Button size="sm" onClick={handleSendReply} disabled={isSending}>
                            {isSending ? <RefreshCw size={16} className="animate-spin" /> : <Send size={16} />}
                            {isSending ? 'Sending...' : 'Send Reply'}
                         </Button>
                      </div>
                   </div>
                </div>
             </>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                   <Mail size={32} className="text-gray-300" />
                </div>
                <p className="font-medium text-gray-900">No message selected</p>
                <p className="text-sm">Select an email to read.</p>
             </div>
          )}
       </Card>
    </div>
  );
};

const BlogModule = ({ blogs, onAdd, onUpdate, onDelete }) => {
   const [view, setView] = useState('list'); 
   const [activeFilter, setActiveFilter] = useState('All');
   const [editingBlog, setEditingBlog] = useState(null);

   const startCreate = () => { setEditingBlog(null); setView('create'); };
   const startEdit = (blog) => { setEditingBlog(blog); setView('edit'); };
   const handleBack = () => { setView('list'); setEditingBlog(null); };

   // SUB-COMPONENT: Blog List View
   const BlogList = () => {
      const filteredBlogs = blogs.filter(b => activeFilter === 'All' || b.status === activeFilter);
      return (
         <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <div>
                  <h1 className="text-2xl font-bold text-gray-900">Blog Posts</h1>
                  <p className="text-sm text-gray-500">Create and manage content for your audience.</p>
               </div>
               <Button onClick={startCreate}><Plus size={18} /> Create Post</Button>
            </div>

            {/* Filters */}
            <Card className="p-1.5 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50 border border-gray-200/60">
               <div className="flex p-1 bg-gray-200/50 rounded-lg overflow-x-auto">
                  {['All', 'Published', 'Draft', 'Archived'].map(tab => (
                     <button 
                        key={tab} 
                        onClick={() => setActiveFilter(tab)}
                        className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap ${activeFilter === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                     >
                        {tab}
                     </button>
                  ))}
               </div>
               <div className="flex gap-2 w-full sm:w-auto px-2">
                  <div className="relative flex-1 sm:w-64 group">
                     <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={16} />
                     <input type="text" placeholder="Search posts..." className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-200 bg-white text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
                  </div>
               </div>
            </Card>

            {/* Blog Table */}
            <Card className="overflow-hidden border-t-4 border-t-indigo-500">
               <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                     <thead className="bg-gray-50/80 border-b border-gray-100">
                        <tr>
                           <th className="px-6 py-4 font-semibold text-gray-600 text-xs uppercase">Article</th>
                           <th className="px-6 py-4 font-semibold text-gray-600 text-xs uppercase">Author</th>
                           <th className="px-6 py-4 font-semibold text-gray-600 text-xs uppercase">Status</th>
                           <th className="px-6 py-4 font-semibold text-gray-600 text-xs uppercase">Stats</th>
                           <th className="px-6 py-4 font-semibold text-gray-600 text-xs uppercase text-right">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-100">
                        {filteredBlogs.length > 0 ? filteredBlogs.map((blog) => (
                           <tr key={blog.id} className="group hover:bg-gray-50/50 transition-colors">
                              <td className="px-6 py-4 max-w-md">
                                 <div className="flex gap-4">
                                    <div className="w-16 h-12 rounded-lg bg-gray-200 overflow-hidden flex-shrink-0 border border-gray-100">
                                       <img src={blog.cover} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <div>
                                       <p className="font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">{blog.title}</p>
                                       <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                                          <Badge colorClass={blog.category === 'Tutorial' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'}>
                                             {blog.category}
                                          </Badge>
                                          <span>• {blog.read_time} read</span>
                                       </div>
                                    </div>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <div className="flex items-center gap-2">
                                    <img src={blog.author.avatar} className="w-6 h-6 rounded-full border border-gray-200" alt="" />
                                    <span className="text-gray-700 text-sm font-medium">{blog.author.name}</span>
                                 </div>
                              </td>
                              <td className="px-6 py-4">
                                 <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                    blog.status === 'Published' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                                 }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${blog.status === 'Published' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                                    {blog.status}
                                 </span>
                                 <div className="text-[10px] text-gray-400 mt-1 pl-1">Updated {blog.date}</div>
                              </td>
                              <td className="px-6 py-4 text-gray-500">
                                 <div className="flex flex-col gap-1 text-xs">
                                    <span className="flex items-center gap-1.5"><Eye size={12} /> {blog.views?.toLocaleString()}</span>
                                    <span className="flex items-center gap-1.5"><MessageSquare size={12} /> {blog.comments}</span>
                                 </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                 <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="sm" onClick={() => startEdit(blog)} className="!px-2 hover:bg-indigo-50 hover:text-indigo-600"><Edit2 size={16}/></Button>
                                    <Button variant="ghost" size="sm" onClick={() => onDelete(blog.id)} className="!px-2 text-gray-400 hover:text-red-600 hover:bg-red-50"><Trash2 size={16}/></Button>
                                 </div>
                              </td>
                           </tr>
                        )) : (
                           <tr><td colSpan={5} className="text-center py-12 text-gray-500">No blog posts found matching your filter.</td></tr>
                        )}
                     </tbody>
                  </table>
               </div>
            </Card>
         </div>
      );
   };

   // SUB-COMPONENT: Blog Editor (CMS)
   const BlogForm = () => {
      // Initialize form state
      const [formData, setFormData] = useState(editingBlog || {
         title: '',
         slug: '',
         author: { name: 'Admin User', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
         read_time: '5 min',
         category: 'Tutorial',
         status: 'Draft',
         intro: '',
         content_sections: [{ id: Date.now(), heading: '', type: 'paragraph', content: '' }],
         benefits: [],
         cover: ''
      });

      const [benefitInput, setBenefitInput] = useState('');

      // Auto-generate slug
      useEffect(() => {
         if (!editingBlog && formData.title) {
            setFormData(p => ({ ...p, slug: formData.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') }));
         }
      }, [formData.title]);

      // --- Section Handlers ---
      const addSection = () => {
         setFormData(p => ({
            ...p,
            content_sections: [...p.content_sections, { id: Date.now(), heading: '', type: 'paragraph', content: '' }]
         }));
      };

      const updateSection = (id, field, value) => {
         setFormData(p => ({
            ...p,
            content_sections: p.content_sections.map(s => s.id === id ? { ...s, [field]: value } : s)
         }));
      };

      const removeSection = (id) => {
         setFormData(p => ({
            ...p,
            content_sections: p.content_sections.filter(s => s.id !== id)
         }));
      };

      // --- Benefits Handlers ---
      const addBenefit = () => {
         if (benefitInput.trim()) {
            setFormData(p => ({ ...p, benefits: [...(p.benefits || []), benefitInput] }));
            setBenefitInput('');
         }
      };

      const removeBenefit = (idx) => {
         setFormData(p => ({ ...p, benefits: p.benefits.filter((_, i) => i !== idx) }));
      };

      const handleSave = () => {
         if (!formData.title) return alert("Title is required");
         const payload = {
            ...formData,
            id: editingBlog ? editingBlog.id : Date.now(),
            date: 'Just now',
            views: editingBlog?.views || 0,
            comments: editingBlog?.comments || 0,
            cover: formData.cover || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop'
         };
         editingBlog ? onUpdate(payload) : onAdd(payload);
         handleBack();
      };

      return (
         <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in">
            {/* Editor Top Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b border-gray-100 gap-4">
               <div className="flex items-center gap-4">
                  <button onClick={handleBack} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors"><ArrowLeft size={20} /></button>
                  <div>
                     <h1 className="text-xl font-bold text-gray-900">{editingBlog ? 'Edit Post' : 'New Blog Post'}</h1>
                     <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span className={`w-2 h-2 rounded-full ${formData.status === 'Published' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                        {formData.status} Mode
                     </div>
                  </div>
               </div>
               <div className="flex gap-2 w-full sm:w-auto justify-end">
                  <Button variant="ghost" onClick={handleBack}>Cancel</Button>
                  <Button onClick={handleSave}><Save size={18}/> {editingBlog ? 'Update Post' : 'Publish Post'}</Button>
               </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 h-full overflow-y-auto lg:overflow-hidden">
               {/* MAIN CONTENT AREA */}
               <div className="flex-1 lg:overflow-y-auto pr-2 pb-20 custom-scrollbar">
                  <div className="space-y-8 max-w-4xl">
                     
                     {/* 1. Header Inputs */}
                     <div className="space-y-4">
                        <Input 
                           placeholder="Enter post title..." 
                           className="text-3xl font-bold border-none px-0 focus:ring-0 placeholder:text-gray-300"
                           value={formData.title}
                           onChange={e => setFormData({...formData, title: e.target.value})}
                        />
                        <div className="flex items-center gap-2 text-sm text-gray-400 font-mono bg-gray-50 p-2 rounded w-fit">
                           <Globe2 size={14}/> starterkit.io/blog/
                           <span className="text-gray-600">{formData.slug || 'url-slug'}</span>
                        </div>
                     </div>

                     {/* 2. Intro Area */}
                     <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                        <label className="text-xs font-bold text-gray-500 uppercase mb-2 block">Introduction / Summary</label>
                        <textarea 
                           className="w-full bg-transparent border-none outline-none text-gray-600 text-lg leading-relaxed resize-none"
                           rows="3"
                           placeholder="Write a catchy intro..."
                           value={formData.intro}
                           onChange={e => setFormData({...formData, intro: e.target.value})}
                        />
                     </div>

                     {/* 3. Content Builder (Sections) */}
                     <div className="space-y-6">
                        <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                           <h3 className="font-bold text-gray-900">Content Sections</h3>
                           <Button size="sm" variant="secondary" onClick={addSection}><PlusCircle size={16}/> Add Section</Button>
                        </div>
                        
                        {formData.content_sections.map((section, idx) => (
                           <div key={section.id} className="group relative border border-gray-200 rounded-xl p-6 bg-white hover:border-indigo-200 transition-colors shadow-sm">
                              {/* Remove Button */}
                              <button onClick={() => removeSection(section.id)} className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <Trash2 size={18}/>
                              </button>

                              <div className="space-y-4">
                                 <Input 
                                    placeholder="Section Heading (Optional)" 
                                    className="font-bold text-lg border-none px-0 py-0 h-auto focus:ring-0 placeholder:text-gray-300"
                                    value={section.heading}
                                    onChange={e => updateSection(section.id, 'heading', e.target.value)}
                                 />
                                 
                                 {/* Type Switcher */}
                                 <div className="flex gap-2 mb-2">
                                    {['paragraph', 'quote', 'list'].map(type => (
                                       <button 
                                          key={type}
                                          onClick={() => updateSection(section.id, 'type', type)}
                                          className={`p-1.5 rounded text-xs flex items-center gap-1 border ${section.type === type ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-gray-200 text-gray-500'}`}
                                       >
                                          {type === 'paragraph' && <AlignLeft size={14}/>}
                                          {type === 'quote' && <Quote size={14}/>}
                                          {type === 'list' && <ListIcon size={14}/>}
                                          <span className="capitalize">{type}</span>
                                       </button>
                                    ))}
                                 </div>

                                 <textarea 
                                    className={`w-full rounded-lg border border-gray-200 p-4 text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all min-h-[120px] ${
                                       section.type === 'quote' ? 'italic bg-gray-50 border-l-4 border-l-indigo-400' : 
                                       section.type === 'list' ? 'font-mono text-sm' : ''
                                    }`}
                                    placeholder={section.type === 'list' ? 'Item 1\nItem 2\nItem 3' : 'Write content here...'}
                                    value={section.content}
                                    onChange={e => updateSection(section.id, 'content', e.target.value)}
                                 />
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
               </div>

               {/* SIDEBAR SETTINGS */}
               <div className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6 lg:overflow-y-auto pl-0 lg:pl-2 border-t lg:border-t-0 lg:border-l border-gray-100 pb-20 pt-6 lg:pt-0">
                  {/* Status Card */}
                  <Card className="p-4 space-y-4">
                     <h4 className="text-xs font-bold text-gray-500 uppercase">Publishing</h4>
                     <div className="space-y-3">
                        <div>
                           <label className="text-xs font-semibold text-gray-600 block mb-1">Status</label>
                           <select 
                              className="w-full border border-gray-200 rounded px-2 py-1.5 text-sm outline-none focus:border-indigo-500"
                              value={formData.status}
                              onChange={e => setFormData({...formData, status: e.target.value})}
                           >
                              <option>Published</option>
                              <option>Draft</option>
                              <option>Archived</option>
                           </select>
                        </div>
                        <div>
                           <label className="text-xs font-semibold text-gray-600 block mb-1">Author Name</label>
                           <Input 
                              placeholder="Name" 
                              value={formData.author.name}
                              onChange={e => setFormData({...formData, author: {...formData.author, name: e.target.value}})}
                           />
                        </div>
                        <div>
                           <label className="text-xs font-semibold text-gray-600 block mb-1">Read Time</label>
                           <Input 
                              placeholder="e.g. 5 min" 
                              value={formData.read_time}
                              onChange={e => setFormData({...formData, read_time: e.target.value})}
                           />
                        </div>
                     </div>
                  </Card>

                  {/* Category & Benefits */}
                  <Card className="p-4 space-y-4">
                     <h4 className="text-xs font-bold text-gray-500 uppercase">Organization</h4>
                     <div>
                        <label className="text-xs font-semibold text-gray-600 block mb-2">Category</label>
                        <div className="space-y-2">
                           {['Tutorial', 'Changelog', 'Opinion'].map(cat => (
                              <label key={cat} className="flex items-center gap-2 cursor-pointer">
                                 <input 
                                    type="radio" 
                                    name="category" 
                                    checked={formData.category === cat}
                                    onChange={() => setFormData({...formData, category: cat})}
                                    className="text-indigo-600 focus:ring-indigo-500"
                                 />
                                 <span className="text-sm text-gray-700">{cat}</span>
                              </label>
                           ))}
                        </div>
                     </div>

                     {/* Dynamic Benefits List (Only for Tutorial/Changelog) */}
                     {(formData.category === 'Tutorial' || formData.category === 'Changelog') && (
                        <div className="pt-4 border-t border-gray-100 animate-slide-up">
                           <label className="text-xs font-semibold text-gray-600 block mb-2">Key Benefits</label>
                           <div className="flex gap-1 mb-2">
                              <input 
                                 className="flex-1 border border-gray-200 rounded px-2 py-1 text-sm outline-none"
                                 placeholder="Add benefit..."
                                 value={benefitInput}
                                 onChange={e => setBenefitInput(e.target.value)}
                                 onKeyDown={e => e.key === 'Enter' && addBenefit()}
                              />
                              <Button size="sm" onClick={addBenefit}><PlusCircle size={14}/></Button>
                           </div>
                           <ul className="space-y-1">
                              {(formData.benefits || []).map((b, i) => (
                                 <li key={i} className="flex items-center justify-between bg-gray-50 px-2 py-1 rounded text-xs text-gray-600">
                                    {b}
                                    <button onClick={() => removeBenefit(i)} className="text-red-400 hover:text-red-600"><X size={12}/></button>
                                 </li>
                              ))}
                           </ul>
                        </div>
                     )}
                  </Card>

                  {/* Cover Image */}
                  <Card className="p-4 space-y-2">
                     <h4 className="text-xs font-bold text-gray-500 uppercase">Cover Image</h4>
                     <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden border border-gray-200 relative group cursor-pointer">
                        {formData.cover ? (
                           <img src={formData.cover} className="w-full h-full object-cover" alt="Cover" />
                        ) : (
                           <div className="flex items-center justify-center h-full text-gray-400"><ImageIcon size={24}/></div>
                        )}
                        <div className="absolute inset-0 bg-black/40 hidden group-hover:flex items-center justify-center">
                           <Button size="sm" variant="secondary" onClick={() => setFormData({...formData, cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800'})}>Change</Button>
                        </div>
                     </div>
                  </Card>
               </div>
            </div>
         </div>
      );
   };

   return view === 'list' ? <BlogList /> : <BlogForm />;
};

const Reviews = () => {
   const [activeTab, setActiveTab] = useState('All');
   const [filterRating, setFilterRating] = useState('All Stars');

   const StatsCard = ({ label, value, icon: Icon, colorClass }) => (
      <Card className="p-4 flex items-center gap-4">
         <div className={`p-3 rounded-xl ${colorClass}`}>
            <Icon size={24} />
         </div>
         <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{label}</p>
            <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
         </div>
      </Card>
   );

   return (
      <div className="space-y-6 animate-fade-in">
         {/* Page Header */}
         <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
               <h1 className="text-2xl font-bold text-gray-900">Reviews & Ratings</h1>
               <p className="text-sm text-gray-500">Manage customer feedback and product reputation.</p>
            </div>
            <div className="flex gap-2">
               <Button variant="secondary"><Download size={18}/> Export Report</Button>
            </div>
         </div>

         {/* Stats Row */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatsCard label="Total Reviews" value="1,248" icon={MessageCircle} colorClass="bg-indigo-50 text-indigo-600" />
            <StatsCard label="Average Rating" value="4.8/5.0" icon={Star} colorClass="bg-yellow-50 text-yellow-600" />
            <StatsCard label="5 Star Reviews" value="85%" icon={ThumbsUp} colorClass="bg-green-50 text-green-600" />
         </div>

         {/* Filter & Search Bar */}
         <Card className="p-1.5 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gray-50/50 border border-gray-200/60">
            <div className="flex p-1 bg-gray-200/50 rounded-lg w-full sm:w-auto">
               {['All', 'Published', 'Pending', 'Trash'].map(tab => (
                  <button 
                     key={tab} 
                     onClick={() => setActiveTab(tab)}
                     className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all flex-1 sm:flex-none ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                  >
                     {tab}
                  </button>
               ))}
            </div>
            <div className="flex gap-2 w-full sm:w-auto px-2 items-center">
               <select 
                  className="bg-white border border-gray-200 text-gray-700 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block p-2 outline-none"
                  value={filterRating}
                  onChange={(e) => setFilterRating(e.target.value)}
               >
                  <option>All Stars</option>
                  <option>5 Stars Only</option>
                  <option>4 Stars Only</option>
                  <option>Under 3 Stars</option>
               </select>
               <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input type="text" placeholder="Search reviews..." className="w-full pl-9 pr-4 py-2 rounded-lg border border-gray-200 bg-white text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none" />
               </div>
            </div>
         </Card>

         {/* Reviews Grid */}
         <div className="grid grid-cols-1 gap-4">
            {MOCK_REVIEWS.map((review) => (
               <Card key={review.id} className="p-6 transition-all hover:shadow-md">
                  <div className="flex items-start gap-4">
                     {/* User Avatar */}
                     <img src={review.user.avatar} alt="" className="w-12 h-12 rounded-full object-cover border border-gray-100" />
                     
                     <div className="flex-1">
                        {/* Header: Name, Rating, Product */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                           <div>
                              <h4 className="font-bold text-gray-900 text-sm">{review.user.name}</h4>
                              <div className="flex items-center gap-2 mt-1">
                                 <div className="flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                       <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-yellow-400" : "text-gray-300"} />
                                    ))}
                                 </div>
                                 <span className="text-xs text-gray-400">• {review.date}</span>
                              </div>
                           </div>
                           <Badge colorClass="bg-gray-100 text-gray-600 mt-2 sm:mt-0" icon={Box}>
                              {review.product}
                           </Badge>
                        </div>

                        {/* Content */}
                        <p className="text-gray-600 text-sm leading-relaxed mb-4">
                           {review.content}
                        </p>

                        {/* Footer: Actions & Status */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pt-4 border-t border-gray-50 gap-4">
                           <div className="flex gap-2 w-full sm:w-auto justify-between sm:justify-start">
                              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-indigo-600"><Reply size={16}/> Reply</Button>
                              <div className="w-px h-6 bg-gray-200 my-auto"></div>
                              {review.status === 'Pending' ? (
                                 <Button variant="ghost" size="sm" className="text-green-600 hover:bg-green-50"><Check size={16}/> Approve</Button>
                              ) : (
                                 <Button variant="ghost" size="sm" className="text-gray-500 hover:text-amber-600"><Flag size={16}/> Report</Button>
                              )}
                              <Button variant="ghost" size="sm" className="text-gray-500 hover:text-red-600"><Trash2 size={16}/> Delete</Button>
                           </div>

                           <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                              <span className="flex items-center gap-1.5 text-xs text-gray-500">
                                 <ThumbsUp size={14} /> {review.likes} Helpful
                              </span>
                              <span className={`px-2 py-1 rounded text-xs font-bold ${
                                 review.status === 'Published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                              }`}>
                                 {review.status.toUpperCase()}
                              </span>
                           </div>
                        </div>
                     </div>
                  </div>
               </Card>
            ))}
         </div>
      </div>
   );
};

const SettingsPage = () => {
   const [activeTab, setActiveTab] = useState('profile');

   const tabs = [
      { id: 'profile', label: 'My Profile', icon: User, desc: 'Manage your personal info' },
      { id: 'notifications', label: 'Notifications', icon: BellRing, desc: 'Email & push preferences' },
      { id: 'team', label: 'Team Members', icon: Users, desc: 'Manage access & roles' },
      { id: 'billing', label: 'Billing & Plan', icon: BillingIcon, desc: 'Subscription details' },
      { id: 'security', label: 'Security', icon: ShieldCheck, desc: '2FA & Password' },
   ];

   const Toggle = ({ label, desc, defaultChecked }) => (
      <div className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
         <div>
            <p className="font-medium text-gray-900 text-sm">{label}</p>
            <p className="text-xs text-gray-500">{desc}</p>
         </div>
         <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" defaultChecked={defaultChecked} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-indigo-100 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
         </label>
      </div>
   );

   return (
      <div className="space-y-6 animate-fade-in">
         {/* Header */}
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
            <p className="text-sm text-gray-500">Manage your account settings and preferences.</p>
         </div>

         <div className="flex flex-col lg:flex-row gap-8 items-start">
            {/* Sidebar Navigation */}
            <Card className="w-full lg:w-72 flex-shrink-0 overflow-hidden">
               <div className="flex flex-col p-2">
                  {tabs.map(tab => (
                     <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`text-left px-4 py-3 rounded-lg flex items-center gap-3 transition-all ${
                           activeTab === tab.id 
                              ? 'bg-indigo-50 text-indigo-700' 
                              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        }`}
                     >
                        <tab.icon size={18} className={activeTab === tab.id ? 'text-indigo-600' : 'text-gray-400'} />
                        <div>
                           <p className="font-medium text-sm">{tab.label}</p>
                           <p className="text-[10px] opacity-70 leading-none mt-0.5">{tab.desc}</p>
                        </div>
                     </button>
                  ))}
               </div>
            </Card>

            {/* Content Area */}
            <div className="flex-1 w-full space-y-6">
               {/* PROFILE TAB */}
               {activeTab === 'profile' && (
                  <Card className="p-8 space-y-8 animate-slide-up">
                     <div>
                        <h3 className="text-lg font-bold text-gray-900">Public Profile</h3>
                        <p className="text-sm text-gray-500">This will be displayed on your public profile.</p>
                     </div>

                     {/* Avatar */}
                     <div className="flex items-center gap-6">
                        <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop" className="w-20 h-20 rounded-full border-4 border-gray-100" alt="Profile" />
                        <div>
                           <div className="flex gap-3 mb-2">
                              <Button variant="secondary" size="sm">Change Avatar</Button>
                              <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600 hover:bg-red-50">Delete</Button>
                           </div>
                           <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
                        </div>
                     </div>

                     {/* Form */}
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input label="First Name" defaultValue="Admin" />
                        <Input label="Last Name" defaultValue="User" />
                        <div className="col-span-2">
                           <Input label="Email Address" defaultValue="admin@starterkit.io" icon={Mail} />
                        </div>
                        <div className="col-span-2">
                           <div className="flex flex-col gap-1.5">
                              <label className="text-xs font-semibold text-gray-600 uppercase tracking-wide">Bio</label>
                              <textarea className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 outline-none min-h-[100px]" defaultValue="Lead developer and administrator." />
                           </div>
                        </div>
                     </div>
                     
                     <div className="flex justify-end pt-4 border-t border-gray-100">
                        <Button>Save Changes</Button>
                     </div>
                  </Card>
               )}

               {/* NOTIFICATIONS TAB */}
               {activeTab === 'notifications' && (
                  <Card className="p-8 space-y-6 animate-slide-up">
                     <div>
                        <h3 className="text-lg font-bold text-gray-900">Notification Preferences</h3>
                        <p className="text-sm text-gray-500">Choose what you want to be notified about.</p>
                     </div>
                     
                     <div className="space-y-2">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-4">Email Notifications</h4>
                        <Toggle label="Product Updates" desc="Receive emails about new features and improvements" defaultChecked={true} />
                        <Toggle label="Security Alerts" desc="Get notified about suspicious login attempts" defaultChecked={true} />
                        <Toggle label="New Reviews" desc="When a customer writes a review" defaultChecked={false} />
                     </div>

                     <div className="space-y-2 pt-6">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-4">Push Notifications</h4>
                        <Toggle label="New Orders" desc="Get a notification for every new sale" defaultChecked={true} />
                        <Toggle label="Messages" desc="When you receive a new support message" defaultChecked={true} />
                     </div>
                  </Card>
               )}

               {/* TEAM TAB */}
               {activeTab === 'team' && (
                  <Card className="p-8 space-y-6 animate-slide-up">
                     <div className="flex justify-between items-center">
                        <div>
                           <h3 className="text-lg font-bold text-gray-900">Team Members</h3>
                           <p className="text-sm text-gray-500">Manage who has access to this project.</p>
                        </div>
                        <Button size="sm"><UserPlus size={16}/> Invite Member</Button>
                     </div>

                     <div className="border rounded-lg border-gray-200 overflow-hidden">
                        {[
                           { name: 'Admin User', email: 'admin@starterkit.io', role: 'Owner', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100' },
                           { name: 'Sarah Connor', email: 'sarah@design.co', role: 'Editor', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
                           { name: 'James Lo', email: 'james@dev.io', role: 'Viewer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100' },
                        ].map((member, idx) => (
                           <div key={idx} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-0 bg-white hover:bg-gray-50 transition-colors">
                              <div className="flex items-center gap-3">
                                 <img src={member.img} className="w-10 h-10 rounded-full" alt="" />
                                 <div>
                                    <p className="text-sm font-bold text-gray-900">{member.name}</p>
                                    <p className="text-xs text-gray-500">{member.email}</p>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4">
                                 <span className="text-xs font-medium bg-gray-100 px-2 py-1 rounded text-gray-600">{member.role}</span>
                                 {member.role !== 'Owner' && <button className="text-gray-400 hover:text-red-500"><Trash2 size={16}/></button>}
                              </div>
                           </div>
                        ))}
                     </div>
                  </Card>
               )}

               {/* BILLING TAB */}
               {activeTab === 'billing' && (
                  <Card className="p-8 space-y-8 animate-slide-up">
                     <div>
                        <h3 className="text-lg font-bold text-gray-900">Current Plan</h3>
                        <p className="text-sm text-gray-500">You are currently on the Pro Plan.</p>
                     </div>

                     <div className="bg-indigo-600 rounded-xl p-6 text-white flex flex-col sm:flex-row justify-between items-center gap-4 shadow-lg shadow-indigo-200">
                        <div className="text-center sm:text-left">
                           <p className="text-indigo-200 font-medium text-sm mb-1">Current Subscription</p>
                           <h2 className="text-3xl font-bold">Pro Plan</h2>
                           <p className="text-indigo-100 text-sm mt-2 opacity-80">Renews on Nov 24, 2023</p>
                        </div>
                        <div className="text-center sm:text-right w-full sm:w-auto">
                           <div className="text-3xl font-bold mb-1">$49<span className="text-lg font-normal text-indigo-200">/mo</span></div>
                           <Button variant="secondary" size="sm" className="bg-white/20 border-transparent text-white hover:bg-white/30 w-full sm:w-auto">Manage Subscription</Button>
                        </div>
                     </div>

                     <div>
                        <h4 className="text-sm font-bold text-gray-900 mb-4">Payment Method</h4>
                        <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                           <div className="flex items-center gap-4">
                              <div className="w-12 h-8 bg-gray-100 rounded border border-gray-200 flex items-center justify-center">
                                 <CreditCard size={20} className="text-gray-600"/>
                              </div>
                              <div>
                                 <p className="text-sm font-bold text-gray-900">Visa ending in 4242</p>
                                 <p className="text-xs text-gray-500">Expiry 12/2024</p>
                              </div>
                           </div>
                           <Button variant="ghost" size="sm">Edit</Button>
                        </div>
                     </div>
                  </Card>
               )}
               
               {/* SECURITY TAB */}
               {activeTab === 'security' && (
                  <Card className="p-8 space-y-8 animate-slide-up">
                     <div>
                        <h3 className="text-lg font-bold text-gray-900">Security</h3>
                        <p className="text-sm text-gray-500">Manage your password and security settings.</p>
                     </div>

                     <div className="max-w-md space-y-4">
                        <Input label="Current Password" type="password" icon={Lock} />
                        <Input label="New Password" type="password" icon={Key} />
                        <Input label="Confirm New Password" type="password" icon={Key} />
                        <div className="pt-2">
                           <Button>Update Password</Button>
                        </div>
                     </div>

                     <div className="pt-6 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                           <div>
                              <h4 className="font-bold text-gray-900 text-sm">Two-Factor Authentication</h4>
                              <p className="text-xs text-gray-500 mt-1">Add an extra layer of security to your account.</p>
                           </div>
                           <Button variant="secondary" className="text-green-600 border-green-200 bg-green-50 hover:bg-green-100">Enabled</Button>
                        </div>
                     </div>
                  </Card>
               )}
            </div>
         </div>
      </div>
   );
};

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center relative overflow-hidden font-sans">
      {/* Mysterious Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md p-8 sm:p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl animate-slide-up">
        <div className="flex flex-col items-center mb-10">
           <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30 mb-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <Box size={32} className="text-white" />
           </div>
           <h2 className="text-3xl font-bold text-center text-white tracking-tight">Admin Portal</h2>
           <p className="text-center text-slate-400 mt-2 text-sm">Enter your credentials to access the dashboard.</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-6">
           <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider ml-1">Email Address</label>
              <div className="relative group">
                 <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
                 <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3.5 pl-12 pr-4 text-slate-200 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-600"
                    placeholder="admin@starterkit.io"
                 />
              </div>
           </div>
           
           <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                 <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Password</label>
              </div>
              <div className="relative group">
                 <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
                 <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-3.5 pl-12 pr-4 text-slate-200 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-slate-600"
                    placeholder="••••••••"
                 />
              </div>
           </div>

           <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-indigo-900/50 hover:shadow-indigo-600/50 relative overflow-hidden group flex items-center justify-center gap-2"
           >
              {isLoading ? (
                 <RefreshCw className="animate-spin" size={20} />
              ) : (
                 <>
                    <span className="relative z-10">Sign In</span>
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                 </>
              )}
           </button>
        </form>
        
        <div className="mt-8 text-center">
           <a href="#" className="text-xs text-slate-500 hover:text-indigo-400 transition-colors">Forgot your password?</a>
        </div>
      </div>
      
      {/* Footer Text */}
      <div className="absolute bottom-6 text-slate-600 text-xs">
         &copy; 2023 StarterKit Admin. Secure Access Only.
      </div>
    </div>
  );
};

export default function App() {
   const [isAuthenticated, setIsAuthenticated] = useState(false);
   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('settings'); // CHANGED: Default to blogs to show the update
  const [subView, setSubView] = useState('list');
  const [toast, setToast] = useState(null);
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [blogs, setBlogs] = useState(MOCK_BLOGS);
  const [docs, setDocs] = useState(MOCK_DOC_PROJECTS);
  const [editingProduct, setEditingProduct] = useState(null);

  const showToast = (msg, type) => {
    setToast({ message: msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  // CRUD Product Handlers
  const handleAddProduct = (newProduct) => {
     setProducts([newProduct, ...products]);
     showToast("Product added successfully!", "success");
     setSubView('list');
  };
  const handleUpdateProduct = (updatedProduct) => {
     setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
     showToast("Product updated successfully!", "success");
     setSubView('list');
     setEditingProduct(null);
  };
  const handleDeleteProduct = (id) => {
     if (window.confirm("Are you sure you want to delete this product?")) {
        setProducts(products.filter(p => p.id !== id));
        showToast("Product deleted.", "error"); // Red toast for deletion
     }
  };
  const startEdit = (product) => {
     setEditingProduct(product);
     setSubView('edit');
  };

  // CRUD Blog Handlers
  const handleAddBlog = (newBlog) => {
      setBlogs([newBlog, ...blogs]);
      showToast("Blog post created successfully!", "success");
  };
  const handleUpdateBlog = (updatedBlog) => {
      setBlogs(blogs.map(b => b.id === updatedBlog.id ? updatedBlog : b));
      showToast("Blog post updated successfully!", "success");
  };
  const handleDeleteBlog = (id) => {
      if (window.confirm("Are you sure you want to delete this blog post?")) {
          setBlogs(blogs.filter(b => b.id !== id));
          showToast("Blog post deleted.", "error");
      }
  };

  if (!isAuthenticated) {
     return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        if (subView === 'add') {
           return <ProductForm onCancel={() => setSubView('list')} onSave={handleAddProduct} />;
        }
        if (subView === 'edit') {
           return <ProductForm onCancel={() => { setSubView('list'); setEditingProduct(null); }} onSave={handleUpdateProduct} initialData={editingProduct} />;
        }
        return <ProductList products={products} onDelete={handleDeleteProduct} onEdit={startEdit} onAdd={() => setSubView('add')} />;
      case 'docs':
        return <DocumentationBuilder docs={docs} setDocs={setDocs} />;
      case 'messages':
        return <Messages />;
      case 'blogs':
        // CHANGED: Using new BlogModule
        return <BlogModule 
            blogs={blogs} 
            onAdd={handleAddBlog} 
            onUpdate={handleUpdateBlog} 
            onDelete={handleDeleteBlog} 
        />;
      case 'reviews': // UPDATE: Added reviews case
        return <Reviews />;
      case 'settings': // UPDATE: Added settings case
        return <SettingsPage />;
      default:
        return <div className="text-center py-20 text-gray-400">Work in Progress</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900">
      {/* Sidebar */}
      <aside className={`w-[260px] bg-slate-900 text-slate-300 flex flex-col fixed h-full z-50 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="h-16 flex items-center px-6 gap-3 border-b border-slate-800">
           <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
              <Box size={18} fill="currentColor" />
           </div>
           <span className="text-white font-bold tracking-wide">StarterKit</span>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-8 overflow-y-auto">
          <div>
             <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Main</p>
             <div className="space-y-1">
               <button onClick={() => setCurrentView('dashboard')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'dashboard' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
                 <Home size={18} /> Dashboard
               </button>
               <button onClick={() => setCurrentView('products')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'products' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
                 <Box size={18} /> Products
               </button>
               <button onClick={() => setCurrentView('blogs')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'blogs' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
                 <FileText size={18} /> Blogs
               </button>
               <button onClick={() => setCurrentView('docs')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'docs' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
                 <BookOpen size={18} /> Documentation
               </button>
             </div>
          </div>
          {/* ... [Rest of Sidebar same as before] ... */}
          <div>
             <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Social & Inbox</p>
             <div className="space-y-1">
               <button onClick={() => setCurrentView('messages')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'messages' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
                 <div className="relative"><Mail size={18} /><span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-900"></span></div> Messages
               </button>
               <button onClick={() => setCurrentView('reviews')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'reviews' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
                 <Star size={18} /> Reviews
               </button>
             </div>
          </div>

          <div>
             <p className="px-3 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">System</p>
             <div className="space-y-1">
               <button onClick={() => setCurrentView('settings')} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentView === 'settings' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/20' : 'hover:bg-slate-800 hover:text-white'}`}>
                 <Settings size={18} /> Settings
               </button>
               <button onClick={() => setIsAuthenticated(false)} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 hover:text-white transition-colors">
                 <LogOut size={18} /> Logout
               </button>
             </div>
          </div>
        </nav>
        
        <div className="p-4 border-t border-slate-800 text-center text-xs text-slate-500">
           v1.0.0 | Admin Panel
        </div>
      </aside>

      {/* Main Content */}
      <main className="md:ml-[260px] ml-0 flex-1 flex flex-col min-w-0 transition-all duration-300">
         {/* Top Header */}
         <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8 sticky top-0 z-20 shadow-sm">
            <div className="flex items-center text-sm text-gray-500 gap-2">
               <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg mr-2">
                   <Menu size={20} />
               </button>
               <span className="hover:text-gray-900 cursor-pointer capitalize hidden sm:inline">{currentView}</span>
               {subView !== 'list' && (
                  <>
                     <ChevronRight size={14} />
                     <span className="font-semibold text-gray-900 capitalize">{subView}</span>
                  </>
               )}
            </div>
            
            <div className="flex items-center gap-6">
               <div className="relative cursor-pointer">
                  <Bell size={20} className="text-gray-400 hover:text-gray-600" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
               </div>
               <div className="flex items-center gap-3 pl-6 border-l border-gray-100 cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" className="w-8 h-8 rounded-full bg-gray-200 ring-2 ring-white shadow-sm" alt="Admin" />
                  <span className="text-sm font-medium text-gray-700">Admin User</span>
               </div>
            </div>
         </header>

         {/* Page Content */}
         <div className="p-8">
            {renderContent()}
         </div>
      </main>

      {/* Toast Render */}
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}