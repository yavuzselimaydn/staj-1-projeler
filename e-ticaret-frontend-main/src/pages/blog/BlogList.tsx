import { ChevronRight, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Badge } from '@/components/ui/Badge';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { ROUTE_PATHS } from '@/constants/routes';
import { fetchBlogPosts } from '@/services/blog';
import { Skeleton } from '@/components/ui/skeleton';

export const BlogList = () => {
  const navigate = useNavigate();
  const { data: posts = [], isLoading, isError } = useQuery({
    queryKey: QUERY_KEYS.blogPosts,
    queryFn: fetchBlogPosts,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 min-h-screen">
        <div className="grid md:grid-cols-2 gap-8">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8">
              <div className="flex justify-between items-start mb-6">
                <Skeleton className="h-6 w-16" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-8 w-3/4 mb-3" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6 mb-2" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return <div className="container mx-auto px-4 py-12 min-h-screen text-red-500">Failed to load blog list.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Changelog & Tutorials</h1>
        <p className="text-gray-600 dark:text-gray-400">Stay up to date with the latest releases and learn how to maximize your productivity.</p>
      </div>

      {posts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <div className="bg-indigo-50 dark:bg-slate-800/50 p-6 rounded-full mb-6 ring-8 ring-indigo-50/50 dark:ring-slate-800/30">
            <FileText className="w-10 h-10 text-indigo-500 dark:text-indigo-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No posts found yet
          </h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-md text-center leading-relaxed">
            There are currently no blog posts or changelogs to list. 
            They will appear here when new content is added.
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-8">
          {posts.map(post => (
            <div
              key={post.id}
              onClick={() => navigate(ROUTE_PATHS.blogDetail(post.id))}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-8 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-6">
                <Badge variant={post.category === 'Changelog' ? 'primary' : 'secondary'}>{post.category}</Badge>
                <span className="text-sm text-gray-500">{post.date}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-indigo-500 transition-colors">{post.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {post.short_desc}
              </p>
              <div className="flex items-center text-sm font-medium text-indigo-600 dark:text-indigo-400">
                Read Article <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
