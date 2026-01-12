import { Button } from '@/components/ui/Button';
import { ChevronLeft, Share2, Check, Quote, Calendar, Clock, Bookmark } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';

import { QUERY_KEYS } from '@/constants/queryKeys';
import { ROUTE_PATHS } from '@/constants/routes';
import { fetchBlogPostById } from '@/services/blog';
import { Skeleton } from '@/components/ui/skeleton';

export const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const postId = Number(id);
  const { data: post, isLoading, isError } = useQuery({
    queryKey: QUERY_KEYS.blogPost(postId),
    queryFn: () => fetchBlogPostById(postId),
    enabled: Boolean(id),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#0F172A] pb-20">
        <div className="container mx-auto px-4 mt-8 md:mt-12 max-w-3xl">
          <div className="space-y-6">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-64 w-full rounded-2xl" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-gray-900 dark:text-white">
        <h2 className="text-2xl font-bold mb-4">Post not found</h2>
        <Button onClick={() => navigate(ROUTE_PATHS.blog)}>Back to Blog</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#0F172A] pb-20">
      {/* Top Navigation Bar (Sticky) */}
      <div className="sticky top-16 z-20 bg-white/80 dark:bg-[#0F172A]/80 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 py-4 transition-all duration-300">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <button
            onClick={() => navigate(ROUTE_PATHS.blog)}
            className="group inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/30 transition-colors">
              <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            </div>
            Back to Blog
          </button>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="p-0 w-10 h-10 rounded-full text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20">
              <Share2 size={18} />
            </Button>
            <Button variant="ghost" className="p-0 w-10 h-10 rounded-full text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20">
              <Bookmark size={18} />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Article Container */}
      <div className="container mx-auto px-4 mt-8 md:mt-12 max-w-3xl">

        {/* Article Header Section (Clean & Modern) */}
        <div className="relative py-12 md:py-16 text-center max-w-4xl mx-auto mb-12">
          {/* Decorative Background Blob */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-linear-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10 blur-3xl rounded-full -z-10 pointer-events-none" />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            {post.category}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight tracking-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-indigo-500/20">
                {post.username.charAt(0).toUpperCase()}
              </div>
              <span className="font-medium text-gray-900 dark:text-white">{post.username}</span>
            </div>
            <span className="hidden sm:inline text-gray-300 dark:text-slate-700">•</span>
            <div className="flex items-center gap-1.5">
              <Calendar size={14} />
              {post.date}
            </div>
            <span className="hidden sm:inline text-gray-300 dark:text-slate-700">•</span>
            <div className="flex items-center gap-1.5">
              <Clock size={14} />
              {post.readTime}
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="prose dark:prose-invert prose-lg max-w-none prose-indigo dark:prose-p:text-gray-300 prose-headings:font-bold prose-headings:text-gray-900 dark:prose-headings:text-white prose-a:text-indigo-600 dark:prose-a:text-indigo-400">
          <p className="lead text-xl md:text-2xl leading-relaxed text-gray-600 dark:text-gray-300 mb-12 font-medium">
            {post.intro}
          </p>

          {post.sections.map((section) => {
            if ('type' in section && section.type === 'quote') {
              return (
                <div key={section.id} className="my-12 relative group">
                  <div className="absolute -top-6 -left-6 text-indigo-100 dark:text-indigo-900/20 -z-10 transition-transform group-hover:scale-110 duration-500">
                    <Quote size={80} strokeWidth={10} className="fill-current" />
                  </div>
                  <blockquote className="relative p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl shadow-indigo-100/50 dark:shadow-none border border-indigo-50 dark:border-slate-700">
                    <p className="text-xl italic text-gray-800 dark:text-gray-200 m-0 relative z-10 font-serif leading-relaxed">
                      "{section.text}"
                    </p>
                  </blockquote>
                </div>
              );
            }

            return (
              <div key={section.id} className="mb-12">
                {section.heading && (
                  <h2 className="flex items-center gap-3 text-2xl md:text-3xl mt-12 mb-6 group">
                    <span className="w-1.5 h-8 bg-indigo-500 rounded-full" />
                    {section.heading}
                  </h2>
                )}

                {section.paragraphs?.map((p, idx) => (
                  <p key={idx} className="mb-6 leading-relaxed text-gray-600 dark:text-gray-300">{p}</p>
                ))}

                {section.bullets && (
                  <div className="my-8 grid gap-3">
                    {section.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-900/50 transition-colors">
                        <div className="mt-1 w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
                          <Check size={14} strokeWidth={3} />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{bullet}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {post.keyBenefits && post.keyBenefits.length > 0 && (
            <div className="mt-16 pt-10 border-t border-gray-100 dark:border-slate-800">
              <h3 className="text-2xl font-bold mb-8 text-center">Key Benefits</h3>
              <div className="grid md:grid-cols-2 gap-6 not-prose">
                {post.keyBenefits.map((benefit, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-linear-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-800/50 border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                      <Check size={20} strokeWidth={3} />
                    </div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{benefit.title}</h4>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
