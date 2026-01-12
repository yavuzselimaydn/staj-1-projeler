import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Edit2, Plus, Search, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { queryKeys } from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'
import { adminApi } from '@/services/adminApi'
import { useState } from 'react'

type BlogListItem = {
  id: number
  title: string
  category: string
  username: string
  date: string
  short_desc: string
}

export const BlogListPage = () => {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [searchQuery, setSearchQuery] = useState('')
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const { data: blogs = [] } = useQuery<BlogListItem[]>({
    queryKey: queryKeys.blogs,
    queryFn: () => adminApi.fetchBlogs(),
  })

  const searchLower = searchQuery.trim().toLowerCase()
  const filteredBlogs = searchLower
    ? blogs.filter((blog) => {
        if (!blog) return false
        const title = typeof blog.title === 'string' ? blog.title : ''
        return title.toLowerCase().includes(searchLower)
      })
    : blogs

  const deleteMutation = useMutation({
    mutationFn: (id: number) => adminApi.deleteBlog(id),
    onSuccess: (_, id) => {
      queryClient.setQueryData<BlogListItem[]>(queryKeys.blogs, (prev = []) => prev.filter((blog) => blog.id !== id))
      toast.success('Blog post deleted successfully')
      setDeleteId(null)
    },
    onError: () => {
      toast.error('Failed to delete blog post')
      setDeleteId(null)
    }
  })

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-4xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Blog Posts
          </h1>
          <p className="text-gray-500 text-base">Manage your content and publications.</p>
        </div>
        <div className="flex items-center gap-3 w-full">
           <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search posts by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-gray-200 bg-white text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none transition-all shadow-sm hover:border-gray-300 font-medium"
            />
          </div>
          <Button onClick={() => navigate(ROUTES.blogNew)} className="shrink-0 shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 px-6 py-3.5 text-base font-semibold">
            <Plus size={20} /> Create Post
          </Button>
        </div>
      </div>

      <div className="grid gap-5">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map((blog) => (
            <Card key={blog.id} className="group hover:shadow-2xl hover:shadow-indigo-100/60 transition-all duration-300 hover:-translate-y-0.5 border-2 border-gray-100 hover:border-indigo-200 rounded-2xl overflow-hidden bg-linear-to-br from-white to-gray-50/30">
              <div className="p-7">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Left side - Main content */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <Badge 
                        className={
                          blog.category === 'Tutorial' 
                            ? 'bg-linear-to-r from-blue-50 to-blue-100 text-blue-700 border-2 border-blue-200 font-semibold' 
                            : blog.category === 'Changelog'
                            ? 'bg-linear-to-r from-emerald-50 to-emerald-100 text-emerald-700 border-2 border-emerald-200 font-semibold'
                            : 'bg-linear-to-r from-purple-50 to-purple-100 text-purple-700 border-2 border-purple-200 font-semibold'
                        }
                      >
                        {blog.category}
                      </Badge>
                      <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <div className="w-1 h-1 rounded-full bg-gray-400"></div>
                        <span>{blog.date}</span>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-bold text-gray-900 text-2xl leading-tight group-hover:text-indigo-600 transition-colors mb-2.5">
                        {blog.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed line-clamp-2 text-base">
                        {blog.short_desc}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <div className="w-11 h-11 rounded-full bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 text-white flex items-center justify-center text-base font-bold shadow-lg shadow-indigo-300/50">
                        {blog.username?.charAt(0)?.toUpperCase() || 'A'}
                      </div>
                      <div>
                        <p className="text-gray-900 text-sm font-bold">{blog.username || 'Unknown'}</p>
                        <p className="text-gray-500 text-xs font-medium">Author</p>
                      </div>
                    </div>
                  </div>

                  {/* Right side - Actions */}
                  <div className="flex flex-row lg:flex-col gap-2.5 shrink-0 self-start">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => navigate(ROUTES.blogEdit(String(blog.id)))} 
                      className="h-10 px-4 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 text-gray-600 font-semibold border-2 border-transparent hover:border-indigo-200 hover:shadow-md transition-all"
                    >
                      <Edit2 size={17} className="mr-2" />
                      Edit
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setDeleteId(blog.id)} 
                      className="h-10 px-4 rounded-xl hover:bg-red-50 hover:text-red-600 text-gray-600 font-semibold border-2 border-transparent hover:border-red-200 hover:shadow-md transition-all"
                    >
                      <Trash2 size={17} className="mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <Card className="border-2 border-dashed border-gray-200 rounded-2xl bg-linear-to-br from-gray-50 to-white">
            <div className="text-center py-24 text-gray-500">
              <div className="flex flex-col items-center gap-5">
                <div className="w-20 h-20 rounded-full bg-linear-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-400 shadow-inner">
                  <Search size={32} strokeWidth={2.5} />
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-700 mb-1">No blog posts found</p>
                  <p className="text-sm text-gray-500">Try adjusting your search or create a new post</p>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
      
      <Dialog open={!!deleteId} onOpenChange={(open) => !open && setDeleteId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Blog Post</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this blog post? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteId(null)}>Cancel</Button>
            <Button 
              variant="destructive"
              onClick={() => deleteId && deleteMutation.mutate(deleteId)}
            >
              <Trash2 size={16} />
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
