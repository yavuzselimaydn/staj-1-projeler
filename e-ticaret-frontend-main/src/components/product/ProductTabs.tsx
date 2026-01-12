import React from 'react';
import {
  Check, Zap, Terminal, Star
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ReviewList } from '@/components/reviews/ReviewList';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import type { ProductDetail, Review, User } from '@/types';
import type { ReviewSchema } from '@/types/schemas';
import { ROUTE_PATHS } from '@/constants/routes';
import { useNavigate } from 'react-router-dom';
import { getIcon } from '@/lib/icons';

interface ProductTabsProps {
  product: ProductDetail;
  reviews: Review[];
  isReviewsLoading: boolean;
  isAuthenticated: boolean;
  user: User | null;
  highestRatedReview: Review | null;
  onReviewSubmit: (data: ReviewSchema) => void;
  isReviewSubmitting: boolean;
  reviewSubmitError: string | null;
  onReviewEdit: (id: number, data: { rating: number; content: string }) => void;
  onReviewDelete: (id: number) => void;
}

export const ProductTabs = ({
  product,
  reviews,
  isReviewsLoading,
  isAuthenticated,
  user,
  highestRatedReview,
  onReviewSubmit,
  isReviewSubmitting,
  reviewSubmitError,
  onReviewEdit,
  onReviewDelete
}: ProductTabsProps) => {
  const navigate = useNavigate();

  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList className="w-full justify-start mb-8 bg-transparent border-b border-gray-200 dark:border-slate-700 p-0 h-auto rounded-none overflow-x-auto scrollbar-hide">
        <TabsTrigger value="description" className="px-6 py-4 font-bold text-sm data-[state=active]:text-indigo-600 dark:data-[state=active]:text-indigo-400 data-[state=active]:shadow-none data-[state=active]:bg-transparent relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-indigo-600 dark:after:bg-indigo-400 after:scale-x-0 data-[state=active]:after:scale-x-100 after:transition-transform rounded-none">Description</TabsTrigger>
        <TabsTrigger value="tech specs" className="px-6 py-4 font-bold text-sm data-[state=active]:text-indigo-600 dark:data-[state=active]:text-indigo-400 data-[state=active]:shadow-none data-[state=active]:bg-transparent relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-indigo-600 dark:after:bg-indigo-400 after:scale-x-0 data-[state=active]:after:scale-x-100 after:transition-transform rounded-none">Tech Specs</TabsTrigger>
        <TabsTrigger value="reviews" className="px-6 py-4 font-bold text-sm data-[state=active]:text-indigo-600 dark:data-[state=active]:text-indigo-400 data-[state=active]:shadow-none data-[state=active]:bg-transparent relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-indigo-600 dark:after:bg-indigo-400 after:scale-x-0 data-[state=active]:after:scale-x-100 after:transition-transform rounded-none">Reviews</TabsTrigger>
      </TabsList>
      <TabsContent value="description" className="animate-fade-in">
        {product.editor_description && (
          <div className="space-y-10">

            {/* 1. Başlık ve Giriş Paragrafı */}
            <div>
              <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                {product.editor_description.heading}
              </h3>

              <div 
                className="prose dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 leading-relaxed
                  [&>p]:mb-4 [&>p]:text-lg [&>p]:leading-relaxed
                  [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-gray-900 [&>h3]:dark:text-white [&>h3]:mb-3 [&>h3]:mt-8
                  [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:mb-4
                  [&>li]:mb-1
                  [&>strong]:font-bold [&>strong]:text-gray-900 [&>strong]:dark:text-white
                  [&>br]:hidden"
                dangerouslySetInnerHTML={{ __html: product.editor_description.content }}
              />
            </div>

            {product.editor_description.callout && (() => {
              const colorMap: Record<string, { container: string, icon: string, text: string }> = {
                green: { container: "bg-green-50 border-green-500 dark:bg-green-900/20", icon: "bg-green-100 text-green-700 dark:bg-green-800 dark:text-green-300", text: "text-green-700 dark:text-green-400" },
                emerald: { container: "bg-emerald-50 border-emerald-500 dark:bg-emerald-900/20", icon: "bg-emerald-100 text-emerald-700 dark:bg-emerald-800 dark:text-emerald-300", text: "text-emerald-700 dark:text-emerald-400" },
                blue: { container: "bg-blue-50 border-blue-500 dark:bg-blue-900/20", icon: "bg-blue-100 text-blue-700 dark:bg-blue-800 dark:text-blue-300", text: "text-blue-700 dark:text-blue-400" },
                indigo: { container: "bg-indigo-50 border-indigo-500 dark:bg-indigo-900/20", icon: "bg-indigo-100 text-indigo-700 dark:bg-indigo-800 dark:text-indigo-300", text: "text-indigo-700 dark:text-indigo-400" },
                purple: { container: "bg-purple-50 border-purple-500 dark:bg-purple-900/20", icon: "bg-purple-100 text-purple-700 dark:bg-purple-800 dark:text-purple-300", text: "text-purple-700 dark:text-purple-400" },
                amber: { container: "bg-amber-50 border-amber-500 dark:bg-amber-900/20", icon: "bg-amber-100 text-amber-700 dark:bg-amber-800 dark:text-amber-300", text: "text-amber-700 dark:text-amber-400" },
                red: { container: "bg-red-50 border-red-500 dark:bg-red-900/20", icon: "bg-red-100 text-red-700 dark:bg-red-800 dark:text-red-300", text: "text-red-700 dark:text-red-400" },
              };
              const styles = colorMap[product.editor_description.callout.color] || colorMap.indigo;

              return (
                <div className={`my-8 border-l-4 p-6 rounded-r-xl transition-all duration-300 ${styles.container}`}>
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-lg shrink-0 ${styles.icon}`}>
                      {(() => {
                        const Icon = getIcon(product.editor_description.callout.icon);
                        return <Icon size={20} />;
                      })()}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">
                        {product.editor_description.callout.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
                        {product.editor_description.callout.content.split(/(\*\*.*?\*\*)/).map((part, index) =>
                          part.startsWith('**') && part.endsWith('**') ? (
                            <span key={index} className={`font-bold ${styles.text}`}>
                              {part.replace(/\*\*/g, '')}
                            </span>
                          ) : part
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* 3. Modern Liste (Highlights) */}
            <div>
              <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                What's Included
              </h4>
              <ul className="grid sm:grid-cols-1 gap-3">
                {product.editor_description.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start group">
                    <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mr-3 mt-0.5 group-hover:scale-110 transition-transform">
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300 font-medium group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4. Alt Kısım: Key Features Grid (Zaten sende vardı, buraya uyumlu hale getirdim) */}
            <div className="pt-8 border-t border-gray-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Zap className="text-amber-500 fill-current" /> Key Features
                </h4>
                <span className="text-xs text-gray-400 bg-gray-100 dark:bg-slate-800 px-2 py-1 rounded">Feature breakdown</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {product.features_list && product.features_list.map((f, idx) => {
                  const colors = [
                    "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
                    "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
                    "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
                    "bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
                    "bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400",
                    "bg-cyan-50 text-cyan-600 dark:bg-cyan-900/20 dark:text-cyan-400",
                    "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400",
                    "bg-teal-50 text-teal-600 dark:bg-teal-900/20 dark:text-teal-400",
                  ];
                  const colorClass = colors[idx % colors.length];
                  
                  return (
                    <div key={idx} className="flex items-start p-4 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all duration-300 group">
                      <div className={`p-2.5 rounded-lg mr-4 transition-colors duration-300 ${colorClass}`}>
                        {(() => {
                          const Icon = getIcon(f.icon);
                          return <Icon size={20} />;
                        })()}
                      </div>
                      <div>
                        <h5 className="font-bold text-gray-900 dark:text-white text-sm group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{f.title}</h5>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}
      </TabsContent>

      <TabsContent value="tech specs">
        {product.tech_details && (
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm dark:shadow-2xl transition-all duration-300 bg-white dark:bg-[#0F172A]">

            {/* 1. Header (Editör Başlığı) */}
            <div className="bg-gray-50 dark:bg-[#1e293b] px-4 py-3 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
              {/* Trafik Işıkları */}
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400/80 dark:bg-red-500 border border-red-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400/80 dark:bg-yellow-500 border border-yellow-500/20"></div>
                <div className="w-3 h-3 rounded-full bg-green-400/80 dark:bg-green-500 border border-green-500/20"></div>
              </div>
              {/* Dosya İsmi */}
              <div className="font-mono text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-2">
                <Terminal size={12} />
                <span>system_check.sh</span>
              </div>
            </div>

            <div className="p-6 space-y-10 font-mono text-sm">

              {/* SECTION 1: SYSTEM REQUIREMENTS (Grid) */}
              <div>
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-400 dark:text-gray-600 select-none">$</span>
                  <span>check-env-variables</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-12">
                  {product.tech_details.requirements.map((req, idx) => (
                    <div key={idx} className="flex justify-between items-center group">
                      <span className="text-gray-500 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-gray-200 transition-colors">
                        {req.label}
                      </span>
                      <span className="font-semibold text-gray-900 dark:text-emerald-400 bg-gray-100 dark:bg-emerald-400/10 px-2 py-0.5 rounded text-xs">
                        {req.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 2: DEPENDENCIES (Modern Cards) */}
              <div>
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-400 dark:text-gray-600 select-none">$</span>
                  <span>cat package.json | grep "critical"</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.tech_details.dependencies.map((dep, idx) => (
                    <div key={idx} className="
              group flex justify-between items-start p-3 rounded-lg border transition-all duration-200
              bg-gray-50 border-gray-200 hover:border-indigo-300 hover:bg-white hover:shadow-md
              dark:bg-slate-800/50 dark:border-slate-700 dark:hover:border-indigo-500/50 dark:hover:bg-slate-800
            ">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-800 dark:text-blue-300 group-hover:text-indigo-600 dark:group-hover:text-blue-200 transition-colors">
                          {dep.name}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-500 mt-0.5">
                          {dep.desc}
                        </span>
                      </div>
                      <Badge variant="outline" className="font-normal text-xs text-gray-500 dark:text-yellow-500 border-gray-200 dark:border-yellow-500/20 dark:bg-yellow-500/10">
                        {dep.ver}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* SECTION 3: FILE TREE (Clean Code Block) */}
              <div>
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold mb-4 pb-2 border-b border-gray-100 dark:border-gray-800">
                  <span className="text-gray-400 dark:text-gray-600 select-none">$</span>
                  <span>tree ./src -L 2</span>
                </div>

                <div className="relative rounded-xl overflow-hidden border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-black/20 p-5">
                  {/* Hafif bir grid pattern ekleyebiliriz arka plana (opsiyonel) */}
                  <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.1] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

                  <pre className="relative text-gray-600 dark:text-gray-400 leading-relaxed overflow-x-auto text-xs sm:text-sm">
                    {product.tech_details.file_tree}
                  </pre>
                </div>
              </div>

            </div>

            {/* Footer Status Bar */}
            <div className="bg-gray-50 dark:bg-[#1e293b] px-4 py-2 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 font-mono">
              <div className="flex gap-4">
                <span>UTF-8</span>
                <span>TypeScript</span>
              </div>
              <div className="flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span>Ready to Compile</span>
              </div>
            </div>

          </div>
        )}
      </TabsContent>

      <TabsContent value="reviews">
        {reviews.length > 0 ? (
          <div className="space-y-8">
            {/* Review Summary */}
            <div className="flex flex-col md:flex-row items-center gap-6 bg-indigo-50 dark:bg-indigo-900/10 p-6 md:p-8 rounded-2xl border border-indigo-100 dark:border-indigo-900/30">
              <div className="text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold text-indigo-600 dark:text-indigo-400">{product.rating}</h2>
                <div className="flex text-amber-400 mt-2 justify-center"><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /></div>
                <span className="text-sm text-gray-500 font-medium mt-1 block">{reviews.length} Reviews</span>
              </div>
              {highestRatedReview && (
                <>
                  <div className="hidden md:block h-16 w-px bg-indigo-200 dark:bg-indigo-800"></div>
                  <div className="flex-1 text-center md:text-left">
                    <p className="text-base md:text-lg font-medium text-gray-900 dark:text-white italic">"{highestRatedReview.content}"</p>
                    <p className="text-sm text-gray-500 mt-2">— {highestRatedReview.username}</p>
                  </div>
                </>
              )}
            </div>

            {/* Write Review Form */}
            {isAuthenticated ? (
              <ReviewForm 
                onSubmit={onReviewSubmit} 
                isSubmitting={isReviewSubmitting} 
                submitError={reviewSubmitError} 
              />
            ) : (
              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-6 text-center">
                <p className="text-gray-600 dark:text-gray-300 mb-4">Please log in to write a review.</p>
                <Button onClick={() => navigate(ROUTE_PATHS.login)}>Log In</Button>
              </div>
            )}

            {/* Reviews List */}
            <ReviewList 
              reviews={reviews} 
              isLoading={isReviewsLoading} 
              isAuthenticated={isAuthenticated} 
              user={user} 
              onEdit={onReviewEdit} 
              onDelete={onReviewDelete} 
            />
          </div>
        ) : (
          // No reviews branch
          <div className="space-y-6">
            {isAuthenticated ? (
              <ReviewForm 
                onSubmit={onReviewSubmit} 
                isSubmitting={isReviewSubmitting} 
                submitError={reviewSubmitError} 
              />
            ) : (
              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl p-6 text-center">
                <p className="text-gray-600 dark:text-gray-300 mb-4">Please log in to write a review.</p>
                <Button onClick={() => navigate(ROUTE_PATHS.login)}>Log In</Button>
              </div>
            )}

            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
              No reviews yet. Be the first to review!
            </div>
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
};
