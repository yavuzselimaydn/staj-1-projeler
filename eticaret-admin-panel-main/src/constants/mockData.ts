import { type CategoryKey, type DashboardSnapshot, type DocProject, type BlogPost, type Message, type Product, type Review } from '@/types/admin'

export const DASHBOARD_DATA: Record<'7d' | '30d' | 'year', DashboardSnapshot> = {
  '7d': {
    revenue: '$12,450',
    revenue_trend: 12.5,
    orders: 145,
    orders_trend: 5.2,
    customers: 48,
    customers_trend: -2.1,
    growth: '+8.4%',
    chartData: [40, 65, 45, 90, 75, 85, 100],
  },
  '30d': {
    revenue: '$48,200',
    revenue_trend: 8.1,
    orders: 580,
    orders_trend: 12.4,
    customers: 210,
    customers_trend: 4.5,
    growth: '+15.2%',
    chartData: [30, 45, 40, 50, 45, 60, 55, 70, 65, 80, 75, 90, 85, 100],
  },
  year: {
    revenue: '$524,800',
    revenue_trend: 24.8,
    orders: 6240,
    orders_trend: 18.2,
    customers: 1850,
    customers_trend: 10.5,
    growth: '+32.1%',
    chartData: [20, 35, 45, 40, 55, 65, 60, 75, 85, 80, 95, 100],
  },
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: 'FinStack Pro',
    short_description: 'Complete Fintech SaaS starter kit with banking integrations.',
    category: 'WEB_TEMPLATE',
    price: 49,
    discount_price: 39,
    rating: 4.8,
    reviews: 12,
    sales: 1240,
    status: 'Active',
    last_updated: '2 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    title: 'E-Commerce Native',
    short_description: 'React Native template for clothing stores.',
    category: 'MOBILE_APP',
    price: 129,
    discount_price: 99,
    rating: 4.5,
    reviews: 8,
    sales: 856,
    status: 'Active',
    last_updated: '1 week ago',
    thumbnail: 'https://images.unsplash.com/photo-1512428559087-560fa5ce7d87?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    title: 'GoLang Microservices',
    short_description: 'Production ready boilerplate for high scale systems.',
    category: 'BACKEND_API',
    price: 89,
    discount_price: null,
    rating: 5,
    reviews: 4,
    sales: 120,
    status: 'Draft',
    last_updated: 'Just now',
    thumbnail: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=100&h=100&fit=crop',
  },
]

export const MOCK_BLOGS: BlogPost[] = [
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
      { id: 'sec2', heading: 'Key Principles', type: 'list', content: 'Security First\nPerformance Optimization\nReal-time Updates' },
    ],
    benefits: ['Scalable Architecture', 'Bank-grade Security', 'Real-time Data'],
    views: 12540,
    comments: 45,
    date: 'Oct 24, 2023',
    cover: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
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
      { id: "sec1", heading: "What's New", type: 'paragraph', content: 'This release focuses on developer experience and rendering speed.' },
    ],
    benefits: ['2x Faster Build Time', 'New Dashboard Components', 'TypeScript Support'],
    views: 3420,
    comments: 12,
    date: 'Nov 01, 2023',
    cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
  },
]

export const MOCK_DOC_PROJECTS: DocProject[] = [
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
            blocks: [{ id: 'b-1', type: 'text', content: 'Complete guide for financial dashboard integration.' }],
          },
        ],
      },
    ],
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
            blocks: [{ id: 'b-2', type: 'code', language: 'bash', content: 'POST /api/v1/auth/login' }],
          },
        ],
      },
    ],
  },
]

export const MOCK_MESSAGES: Message[] = [
  {
    id: 1,
    name: 'Alice Freeman',
    email: 'alice@company.com',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    subject: 'Question about the Extended License',
    preview: 'Hi team, I recently purchased the StarterKit and I was wondering if the extended license covers...',
    content:
      "Hi team,\n\nI recently purchased the StarterKit and I was wondering if the extended license covers multiple sub-domains for a single SaaS product? We are planning to launch separate portals for different regions.\n\nAlso, is there a discount for bulk license purchases?\n\nBest regards,\nAlice",
    date: '10:42 AM',
    fullDate: 'Oct 24, 2023, 10:42 AM',
    unread: true,
    starred: true,
    labels: ['Support', 'Sales'],
  },
  {
    id: 2,
    name: 'Robert Smith',
    email: 'robert@devstudio.io',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    subject: 'Bug report: Dark mode flicker',
    preview: 'I noticed a small issue when switching themes on the dashboard. It seems like the sidebar...',
    content:
      "Hey,\n\nI noticed a small issue when switching themes on the dashboard. It seems like the sidebar background flickers white for a split second before turning dark. \n\nI'm using Chrome v118 on macOS. Let me know if you need a screen recording.\n\nCheers,\nRob",
    date: 'Yesterday',
    fullDate: 'Oct 23, 2023, 4:15 PM',
    unread: false,
    starred: false,
    labels: ['Bug'],
  },
  {
    id: 3,
    name: 'Marketing Team',
    email: 'newsletter@tools.com',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop',
    subject: 'Weekly Analytics Report',
    preview: 'Your weekly summary is here. Traffic is up by 15% compared to last week...',
    content:
      "Here is your weekly summary.\n\nTraffic is up by 15% compared to last week. The new blog post about 'React Performance' is driving significant organic traffic.\n\nClick the attachment to view the full PDF report.\n\nRegards,\nAnalytics Bot",
    date: 'Oct 20',
    fullDate: 'Oct 20, 2023, 9:00 AM',
    unread: false,
    starred: false,
    labels: ['Analytics'],
  },
]

export const MOCK_REVIEWS: Review[] = [
  {
    id: 1,
    user: { name: 'Emily Parker', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop' },
    product: 'FinStack Pro',
    rating: 5,
    date: '2 hours ago',
    content:
      'This starter kit saved me at least 2 months of development time. The banking integration modules are top-notch and the code structure is very clean. Highly recommended for any fintech project!',
    status: 'Published',
    likes: 24,
    replies: 1,
  },
  {
    id: 2,
    user: { name: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
    product: 'E-Commerce Native',
    rating: 4,
    date: '1 day ago',
    content:
      'Great UI components and smooth animations. I had a small issue with the payment gateway setup, but the documentation helped me resolve it quickly.',
    status: 'Pending',
    likes: 5,
    replies: 0,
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
    replies: 2,
  },
]

export const CATEGORY_ORDER: CategoryKey[] = ['WEB_TEMPLATE', 'MOBILE_APP', 'BACKEND_API', 'DESKTOP_APP']
