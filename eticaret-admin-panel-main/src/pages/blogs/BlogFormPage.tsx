import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useFieldArray, type Control, type Resolver, type SubmitHandler, type UseFormRegister } from 'react-hook-form'
import { ArrowLeft, PlusCircle, Save, Trash2, X } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { queryKeys } from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'
import { adminApi } from '@/services/adminApi'
import type { BlogPost } from '@/types/admin'
import { blogSchema, type BlogFormSchema, blogDefaultValues } from '@/types/schemas/blogSchema'
import { useAppDispatch } from '@/hooks/store'
import { setCustomTrail } from '@/store/uiSlice'

const mapBlogToForm = (data: BlogPost): BlogFormSchema => {
  const normalizedCategory = data.category?.trim?.().toUpperCase() || blogDefaultValues.category

  return {
    ...blogDefaultValues,
    title: data.title,
    category: normalizedCategory,
    username: data.username,
    date: data.date,
    readTime: data.readTime,
    short_desc: data.short_desc || '',
    intro: data.intro,
    keyBenefits: data.keyBenefits || [],
    sections: (data.sections || []).map((s) => {
      let sectionType: 'text' | 'list' | 'quote' = 'text'
      let content = ''
      let items: Array<{ value: string }> = []

      // CHANGELOG: bullets array kullanır (list type)
      if (s.bullets && s.bullets.length > 0) {
        sectionType = 'list'
        items = s.bullets.map((v) => ({ value: v }))
      }
      // TUTORIAL: quote type için
      else if (s.type === 'quote' && s.text) {
        sectionType = 'quote'
        content = s.text
      }
      // TUTORIAL: paragraphs array kullanır (text type)
      else if (s.paragraphs && s.paragraphs.length > 0) {
        sectionType = 'text'
        items = s.paragraphs.map((v) => ({ value: v }))
      }
      // Fallback: eski veri yapısı için
      else {
        sectionType = 'text'
        content = s.text || s.content || ''
        if (content) {
          items = [{ value: content }]
        }
      }

      return {
        id: String(s.id),
        heading: s.heading || '',
        type: sectionType,
        content,
        items,
      }
    }),
  }
}

const autoResize = (e: React.FormEvent<HTMLTextAreaElement>) => {
  const target = e.currentTarget
  target.style.height = 'auto'
  target.style.height = `${target.scrollHeight}px`
}

export const BlogFormPage = () => {
  const { blogId } = useParams<{ blogId: string }>()
  const isEdit = Boolean(blogId)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const dispatch = useAppDispatch()

  const { data: blog } = useQuery({
    queryKey: [...queryKeys.blogs, blogId],
    queryFn: () => adminApi.fetchBlogById(Number(blogId)),
    enabled: isEdit
  })

  const {
    control,
    handleSubmit,
    reset,
    register,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BlogFormSchema>({
    resolver: zodResolver(blogSchema) as Resolver<BlogFormSchema>,
    defaultValues: blogDefaultValues,
  })

  const category = watch('category')

  const { fields: sectionFields, append: appendSection, remove: removeSection } = useFieldArray({
    control,
    name: 'sections',
  })

  const { fields: benefitFields, append: appendBenefit, remove: removeBenefit } = useFieldArray({
    control,
    name: 'keyBenefits',
  })

  const handleAddSection = () => {
    const sectionType = category === 'CHANGELOG' ? 'list' : 'text'
    appendSection({ id: String(Date.now()), heading: '', type: sectionType, content: '', items: [{ value: '' }] })
  }

  useEffect(() => {
    if (blog) {
      reset(mapBlogToForm(blog))
      dispatch(setCustomTrail(blog.title))
    } else {
      reset(blogDefaultValues)
      dispatch(setCustomTrail('New Blog Post'))
    }
    // Auto-resize textareas after data load
    setTimeout(() => {
      document.querySelectorAll('textarea').forEach((t) => {
        t.style.height = 'auto'
        t.style.height = `${t.scrollHeight}px`
      })
    }, 100)
  }, [blog, reset, dispatch])

  const upsertMutation = useMutation({
    mutationFn: (payload: BlogPost) => {
      if (isEdit) {
        return adminApi.updateBlog(payload)
      }
      return adminApi.createBlog(payload)
    },
    onSuccess: async (saved) => {
      // Invalidate and refetch the blogs list to ensure fresh data
      await queryClient.invalidateQueries({ queryKey: queryKeys.blogs })
      
      // Update the detail cache
      queryClient.setQueryData([...queryKeys.blogs, String(saved.id)], saved)
      toast.success(isEdit ? 'Blog updated successfully!' : 'Blog post created successfully!')
      setTimeout(() => navigate(ROUTES.blogs), 1000)
    },
    onError: () => toast.error('Failed to save blog'),
  })

  const onSubmit: SubmitHandler<BlogFormSchema> = (values) => {
    // Category CHANGELOG ise: sections içinde bullets kullan
    // Category TUTORIAL ise: sections içinde paragraphs veya type:quote + text kullan
    const payload: BlogPost = {
      id: blog ? blog.id : Date.now(),
      title: values.title,
      category: values.category,
      username: values.username,
      date: values.date || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      readTime: values.readTime,
      short_desc: values.short_desc || '',
      intro: values.intro || '',
      keyBenefits: values.keyBenefits,
      sections: values.sections.map((s, idx) => {
        const baseSection = {
          id: String(s.id || `section-${idx}`),
          heading: s.heading || undefined,
        }

        // CHANGELOG: sadece bullets kullan
        if (values.category === 'CHANGELOG') {
          return {
            ...baseSection,
            bullets: s.items?.map(i => i.value).filter(v => v.trim()) || [],
          }
        }

        // TUTORIAL: quote veya paragraphs
        if (s.type === 'quote') {
          return {
            ...baseSection,
            type: 'quote' as const,
            text: s.content || '',
          }
        }

        // TUTORIAL: paragraphs
        return {
          ...baseSection,
          paragraphs: s.items?.map(i => i.value).filter(v => v.trim()) || [],
        }
      })
    }
    upsertMutation.mutate(payload)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 pb-4 border-b border-gray-100 gap-4">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(ROUTES.blogs)} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{isEdit ? 'Edit Post' : 'New Blog Post'}</h1>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className={`w-2 h-2 rounded-full bg-green-500`} />
              {category} Mode
            </div>
          </div>
        </div>
        <div className="flex gap-2 w-full sm:w-auto justify-end">
          <Button variant="ghost" onClick={() => navigate(ROUTES.blogs)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit(onSubmit)}>
            <Save size={18} /> {isEdit ? 'Update Post' : 'Publish Post'}
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 h-full overflow-y-auto lg:overflow-hidden">
        <div className="flex-1 lg:overflow-y-auto pr-2 pb-20 custom-scrollbar">
          <div className="space-y-8 max-w-4xl">
            <div className="space-y-4">
              <Input
                placeholder="Enter post title..."
                className="text-3xl font-bold border-none px-0 focus:ring-0 placeholder:text-gray-300"
                {...register('title')}
                error={errors.title?.message}
              />
            </div>

            <div className="bg-linear-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-100 shadow-sm">
              <label className="text-xs font-bold text-amber-700 uppercase mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-amber-500 rounded-full"></span>
                Short Description *
              </label>
              <textarea
                className={`w-full bg-white/70 backdrop-blur-sm rounded-xl border p-4 text-gray-700 text-base leading-relaxed resize-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100 transition-all overflow-hidden ${errors.short_desc ? 'border-red-300 bg-red-50/30' : 'border-amber-100'}`}
                rows={2}
                placeholder="Brief summary for the blog list (will be shown as preview)..."
                {...register('short_desc')}
                onInput={autoResize}
              />
              {errors.short_desc && (
                <p className="text-red-600 text-xs mt-2 flex items-center gap-1">
                  <span>⚠</span> {errors.short_desc.message}
                </p>
              )}
            </div>

            <div className="bg-linear-to-br from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 shadow-sm">
              <label className="text-xs font-bold text-indigo-700 uppercase mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-indigo-500 rounded-full"></span>
                Introduction / Summary *
              </label>
              <textarea
                className={`w-full bg-white/70 backdrop-blur-sm rounded-xl border p-4 text-gray-700 text-base leading-relaxed resize-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all overflow-hidden ${errors.intro ? 'border-red-300 bg-red-50/30' : 'border-indigo-100'}`}
                rows={4}
                placeholder="Write a compelling introduction that captures the essence of your post..."
                {...register('intro')}
                onInput={autoResize}
              />
              {errors.intro && (
                <p className="text-red-600 text-xs mt-2 flex items-center gap-1">
                  <span>⚠</span> {errors.intro.message}
                </p>
              )}
            </div>

            <div className="bg-linear-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100 shadow-sm">
              <label className="text-xs font-bold text-purple-700 uppercase mb-3 flex items-center gap-2">
                <span className="w-1 h-4 bg-purple-500 rounded-full"></span>
                Key Benefits *
              </label>
              <p className="text-xs text-purple-600 mb-2">Highlight the main advantages and takeaways from this post.</p>
              {errors.keyBenefits && (
                <p className="text-red-600 text-xs mb-4 flex items-center gap-1">
                  <span>⚠</span> {errors.keyBenefits.message || 'Please add at least one benefit'}
                </p>
              )}
              <div className="space-y-3">
                {benefitFields.map((field, index) => (
                  <div key={field.id} className="bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-purple-100 relative group hover:shadow-md transition-all">
                    <button
                      type="button"
                      onClick={() => removeBenefit(index)}
                      className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X size={16} />
                    </button>
                    <Input 
                      placeholder="Benefit title..." 
                      className="mb-2 text-sm font-semibold bg-white border-purple-100 focus:border-purple-400"
                      {...register(`keyBenefits.${index}.title` as const)}
                      error={errors.keyBenefits?.[index]?.title?.message}
                    />
                    <textarea
                      placeholder="Describe this benefit..."
                      className={`w-full text-sm bg-white border rounded-lg p-3 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all overflow-hidden ${errors.keyBenefits?.[index]?.description ? 'border-red-300' : 'border-purple-100'}`}
                      rows={2}
                      {...register(`keyBenefits.${index}.description` as const)}
                      onInput={autoResize}
                    />
                    {errors.keyBenefits?.[index]?.description && (
                      <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                        <span>⚠</span> {errors.keyBenefits[index]?.description?.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <Button 
                size="sm" 
                variant="secondary" 
                type="button"
                onClick={() => appendBenefit({ title: '', description: '' })}
                className="w-full mt-3 bg-white/80 hover:bg-white border-purple-200 text-purple-700 hover:border-purple-300"
              >
                <PlusCircle size={14} /> Add Benefit
              </Button>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between bg-linear-to-r from-gray-50 to-gray-100 p-4 rounded-xl border border-gray-200 gap-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2">
                    <span className="w-1.5 h-5 bg-indigo-500 rounded-full"></span>
                    Content Sections *
                  </h3>
                  <p className="text-xs text-gray-600 mt-1 ml-3.5">
                    {category === 'CHANGELOG'
                      ? 'Add version updates, improvements, and fixes with bullet points.'
                      : 'Create engaging content with paragraphs, quotes, and highlights.'}
                  </p>
                  {errors.sections && (
                    <p className="text-red-600 text-xs mt-2 ml-3.5 flex items-center gap-1">
                      <span>⚠</span> {errors.sections.message || 'Please add at least one section'}
                    </p>
                  )}
                </div>
                <Button size="sm" variant="secondary" onClick={handleAddSection} className="shrink-0 shadow-sm">
                  <PlusCircle size={16} /> Add {category === 'CHANGELOG' ? 'List ' : ''}Section
                </Button>
              </div>

              {sectionFields.map((section, idx) => (
                <div
                  key={section.id}
                  className="group relative border border-gray-200 rounded-2xl p-6 bg-linear-to-br from-white to-gray-50 hover:border-indigo-300 hover:shadow-lg transition-all duration-200"
                >
                  <button
                    onClick={() => removeSection(idx)}
                    className="absolute top-4 right-4 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    type="button"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div className="space-y-4">
                    <div className="grid gap-3 sm:grid-cols-[220px,1fr]">
                      <Input
                        label="Section ID (JSON) *"
                        placeholder="new-features"
                        className="text-sm"
                        {...register(`sections.${idx}.id` as const)}
                        error={errors.sections?.[idx]?.id?.message}
                        helpText="Matches the `id` field like `new-features` or `quote_rsc`."
                      />
                      <Input
                        label="Section Heading"
                        placeholder="Section Heading (Optional)"
                        className="font-bold text-lg border-none px-0 py-0 h-auto focus:ring-0 placeholder:text-gray-300"
                        {...register(`sections.${idx}.heading` as const)}
                      />
                    </div>

                    <div className="flex gap-2 mb-2">
                      {(category === 'CHANGELOG' ? ['list'] : ['text', 'quote']).map((type) => (
                        <button
                          key={type}
                          onClick={() => setValue(`sections.${idx}.type`, type as any)}
                          type="button"
                          className={`p-1.5 rounded text-xs flex items-center gap-1 border ${
                            (watch(`sections.${idx}.type`) || 'text') === type
                              ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                              : 'bg-white border-gray-200 text-gray-500'
                          }`}
                        >
                          <span className="capitalize">{type}</span>
                        </button>
                      ))}
                    </div>

                    {watch(`sections.${idx}.type`) === 'quote' ? (
                      <div>
                        <textarea
                          className={`w-full rounded-lg border p-4 text-gray-700 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all min-h-[100px] italic bg-gray-50 border-l-4 overflow-hidden ${errors.sections?.[idx]?.content ? 'border-red-300 border-l-red-400' : 'border-gray-200 border-l-indigo-400'}`}
                          placeholder="Enter quote..."
                          {...register(`sections.${idx}.content` as const)}
                          onInput={autoResize}
                        />
                        {errors.sections?.[idx]?.content && (
                          <p className="text-red-600 text-xs mt-1 flex items-center gap-1">
                            <span>⚠</span> {errors.sections[idx]?.content?.message}
                          </p>
                        )}
                      </div>
                    ) : (
                      <SectionItemsEditor 
                        control={control} 
                        register={register}
                        nestIndex={idx} 
                        type={watch(`sections.${idx}.type`) as 'text' | 'list'} 
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-80 shrink-0 flex flex-col gap-6 lg:overflow-y-auto pl-0 lg:pl-2 border-t lg:border-t-0 lg:border-l border-gray-100 pb-20 pt-6 lg:pt-0">
          <Card className="p-5 space-y-4 bg-linear-to-br from-white to-gray-50 shadow-md border-gray-200">
            <h4 className="text-xs font-bold text-gray-700 uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Publishing Details
            </h4>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Author Name</label>
                <Input
                  placeholder="Name"
                  {...register('username')}
                  error={errors.username?.message}
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Read Time</label>
                <Input
                  placeholder="e.g. 5 min"
                  {...register('readTime')}
                  error={errors.readTime?.message}
                />
              </div>
               <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Date *</label>
                <Input
                  placeholder="e.g. Dec 05, 2025"
                  {...register('date')}
                  error={errors.date?.message}
                />
              </div>
            </div>
          </Card>

          <Card className="p-5 space-y-4 bg-linear-to-br from-white to-gray-50 shadow-md border-gray-200">
            <h4 className="text-xs font-bold text-gray-700 uppercase flex items-center gap-2">
              <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
              Organization
            </h4>
            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-2">Category</label>
              <div className="space-y-2">
                {(['TUTORIAL', 'CHANGELOG'] as const).map((cat) => (
                  <label 
                    key={cat} 
                    className={`flex items-center gap-3 cursor-pointer p-3 rounded-lg border transition-all group ${
                      category === cat 
                        ? 'border-indigo-500 bg-indigo-50' 
                        : 'border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/50'
                    }`}
                  >
                    <input
                      type="radio"
                      value={cat}
                      {...register('category')}
                      className="text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                    />
                    <div className="flex-1">
                      <span className={`text-sm font-medium group-hover:text-indigo-700 ${category === cat ? 'text-indigo-900' : 'text-gray-800'}`}>
                        {cat}
                      </span>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {cat === 'TUTORIAL' ? 'Step-by-step guides' : 'Version updates & fixes'}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

const SectionItemsEditor = ({
  control,
  register,
  nestIndex,
  type,
}: {
  control: Control<BlogFormSchema>
  register: UseFormRegister<BlogFormSchema>
  nestIndex: number
  type: 'text' | 'list'
}) => {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `sections.${nestIndex}.items`
  })

  useEffect(() => {
    // Auto-resize new items
    setTimeout(() => {
      document.querySelectorAll('textarea').forEach((t) => {
        t.style.height = 'auto'
        t.style.height = `${t.scrollHeight}px`
      })
    }, 0)
  }, [fields])

  return (
    <div className="space-y-2">
      {fields.map((item, k) => (
        <div key={item.id} className="flex gap-2 items-start group">
           <span className={`mt-2.5 w-1.5 h-1.5 rounded-full shrink-0 ${type === 'list' ? 'bg-indigo-400' : 'bg-transparent'}`} />
           <textarea
              className={`flex-1 rounded-lg border border-gray-200 p-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all overflow-hidden ${type === 'list' ? 'min-h-10' : 'min-h-20'}`}
              placeholder={type === 'list' ? 'List item...' : 'Paragraph text...'}
              {...register(`sections.${nestIndex}.items.${k}.value` as const)}
              onInput={autoResize}
           />
           <button type="button" onClick={() => remove(k)} className="mt-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100">
             <X size={14} />
           </button>
        </div>
      ))}
      <Button size="sm" variant="secondary" type="button" onClick={() => append({ value: '' })} className="w-full mt-2 text-xs">
        <PlusCircle size={14} /> Add {type === 'list' ? 'Item' : 'Paragraph'}
      </Button>
    </div>
  )
}
