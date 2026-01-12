import { useEffect, useState, useRef } from 'react'
import { useForm, useFieldArray, type SubmitHandler, type Resolver, type FieldErrors } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Code, FilePlus, Image as ImageIcon, Info, Plus, Save, Trash2, UploadCloud, X, Zap, Wand2 } from 'lucide-react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { queryKeys } from '@/constants/queryKeys'
import { ROUTES } from '@/constants/routes'
import { adminApi } from '@/services/adminApi'
import { toast } from 'sonner'
import type { ProductFormValues, Product } from '@/types/admin'
import { productSchema, type ProductFormSchema, productDefaultValues } from '@/types/schemas/productSchema'
import { getIcon } from '@/lib/icons'

const mapProductToForm = (product: Product): ProductFormSchema => ({
  id: product.id,
  title: product.title,
  category: product.category,
  categoryId: product.categoryId,
  price: product.price,
  discount_price: product.discount_price,
  version: product.version ?? '',
  short_description: product.short_description,
  images: product.images ?? [],
  tech: product.tech?.map(t => t.name) ?? [],
  techIds: product.techIds ?? [],
  tech_details: product.tech_details ? {
    file_tree: product.tech_details.file_tree,
    requirements: product.tech_details.requirements,
    dependencies: product.tech_details.dependencies.map(d => ({
      name: d.name,
      version: d.version,
      desc: d.desc || ''
    }))
  } : productDefaultValues.tech_details,
  features_list: product.features_list ?? productDefaultValues.features_list,
  editor_content: product.editor_content ?? productDefaultValues.editor_content,
  thumbnailIndex: product.thumbnailIndex ?? 0,
})

export const ProductFormPage = () => {
  const { productId } = useParams<{ productId: string }>()
  const isEdit = Boolean(productId)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState(1)
  const [highlightInput, setHighlightInput] = useState('')
  const [files, setFiles] = useState<(File | null)[] | null>(null)
  const [previewUrls, setPreviewUrls] = useState<string[]>([])
  const fileTreeInputRef = useRef<HTMLTextAreaElement | null>(null)

  const {
    control,
    handleSubmit,
    reset,
    register,
    setValue,
    watch,
    getValues,
    formState: { errors },
  } = useForm<ProductFormSchema>({
    resolver: zodResolver(productSchema) as Resolver<ProductFormSchema>,
    defaultValues: productDefaultValues,
  })

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: adminApi.getCategories,
  })

  const selectedCategoryName = watch('category')
  const selectedCategoryId = categories?.find(c => c.name === selectedCategoryName)?.id

  useEffect(() => {
    if (selectedCategoryId) {
      setValue('categoryId', selectedCategoryId)
    }
  }, [selectedCategoryId, setValue])

  const { data: technologies } = useQuery({
    queryKey: ['technologies', selectedCategoryId],
    queryFn: () => selectedCategoryId ? adminApi.getTechnologies(selectedCategoryId) : Promise.resolve([]),
    enabled: !!selectedCategoryId,
  })

  const { data: productData, isLoading: isProductLoading } = useQuery({
    queryKey: [...queryKeys.products, productId],
    queryFn: () => adminApi.fetchProductById(Number(productId)),
    enabled: isEdit,
  })

  useEffect(() => {
    if (productData) {
      reset(mapProductToForm(productData))
      if (productData.images && productData.images.length > 0) {
        setPreviewUrls(productData.images)
        const initialFiles = new Array(productData.images.length).fill(null)
        setFiles(initialFiles)
        setValue('files', initialFiles)
      }
    }
  }, [productData, reset, setValue])

  const { fields: requirementFields, append: appendRequirement, remove: removeRequirement } = useFieldArray({
    control,
    name: 'tech_details.requirements',
  })

  const { fields: dependencyFields, append: appendDependency, remove: removeDependency } = useFieldArray({
    control,
    name: 'tech_details.dependencies',
  })

  const { fields: featureFields, append: appendFeature, remove: removeFeature } = useFieldArray({
    control,
    name: 'features_list',
  })

  const highlights = watch('editor_content.highlights')

  const productMutation = useMutation({
    mutationFn: async (values: ProductFormSchema) => {
      const filesToUpload = files ? files.filter((f): f is File => f !== null) : null
      if (isEdit && productId) {
        return adminApi.updateProduct(Number(productId), values as ProductFormValues, filesToUpload)
      }
      return adminApi.createProduct(values as ProductFormValues, filesToUpload)
    },
    onSuccess: (saved) => {
      queryClient.setQueryData<Product[]>(queryKeys.products, (prev = []) => {
        const exists = prev.find((item) => item.id === saved.id)
        if (exists) {
          return prev.map((item) => (item.id === saved.id ? saved : item))
        }
        return [saved, ...prev]
      })
      toast.success(isEdit ? 'Product updated successfully!' : 'Product added successfully!')
      navigate(ROUTES.products)
    },
    onError: (error) => {
      console.error(error)
      toast.error(error instanceof Error ? error.message : 'Something went wrong')
    },
  })



  const addHighlight = () => {
    if (!highlightInput.trim()) return
    setValue('editor_content.highlights', [...(highlights || []), highlightInput.trim()])
    setHighlightInput('')
  }

  const removeHighlight = (tag: string) => {
    setValue(
      'editor_content.highlights',
      (highlights || []).filter((t) => t !== tag),
    )
  }

  const onSubmit: SubmitHandler<ProductFormSchema> = (values) => {
    console.log("lkajsdf")
    productMutation.mutate(values)
  }

  const onInvalid = (errors: FieldErrors<ProductFormSchema>) => {
    const errorKeys = Object.keys(errors)
    if (errorKeys.length > 0) {
      toast.error('Please check the form for errors')

      // Determine which tab has the first error
      if (
        errorKeys.some((k) =>
          ['title', 'category', 'price', 'discount_price', 'version', 'short_description'].includes(k),
        )
      ) {
        setActiveTab(1)
      } else if (errorKeys.some((k) => ['thumbnailIndex'].includes(k))) {
        setActiveTab(2)
      } else if (errorKeys.some((k) => ['techIds', 'tech_details'].includes(k))) {
        setActiveTab(3)
      } else if (errorKeys.some((k) => ['features_list'].includes(k))) {
        setActiveTab(4)
      } else if (errorKeys.some((k) => ['editor_content'].includes(k))) {
        setActiveTab(5)
      }
    }
  }

  const STEPS = [
    { id: 1, label: 'General Info', icon: Info, description: 'Title, price & category' },
    { id: 2, label: 'Media Gallery', icon: ImageIcon, description: 'Images & thumbnails' },
    { id: 3, label: 'Tech Specs', icon: Code, description: 'Stack, reqs & file tree' },
    { id: 4, label: 'Marketing', icon: Zap, description: 'Feature cards' },
    { id: 5, label: 'Rich Content', icon: FilePlus, description: 'Editor & details' },
  ]

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files)
      setFiles((prev) => {
        const updated = [...(prev || []), ...newFiles]
        setValue('files', updated, { shouldValidate: true })
        return updated
      })

      const newPreviews = newFiles.map((file) => URL.createObjectURL(file))
      setPreviewUrls((prev) => [...prev, ...newPreviews])
    }
  }

  const removeFile = (index: number) => {
    setFiles((prev) => {
      const updated = prev ? prev.filter((_, i) => i !== index) : null
      setValue('files', updated, { shouldValidate: true })
      return updated
    })
    setPreviewUrls((prev) => {
      const newPreviews = prev.filter((_, i) => i !== index)
      // Also update form images if we are removing an existing image
      const currentImages = watch('images') || []
      if (index < currentImages.length) {
        setValue('images', currentImages.filter((_, i) => i !== index))
      }
      return newPreviews
    })
    
    const currentThumb = watch('thumbnailIndex')
    if (currentThumb === index) {
      setValue('thumbnailIndex', 0)
    } else if (currentThumb > index) {
      setValue('thumbnailIndex', currentThumb - 1)
    }
  }

  const renderGeneralTab = () => (
    <div className="space-y-8 animate-slide-up">
      <div className="border-b border-gray-100 pb-6 mb-6">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">General Information</h3>
        <p className="text-sm text-gray-500 mt-1">Basic details regarding the product listing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
        <div className="col-span-2">
          <Input
            label="Product Title"
            placeholder="e.g. FinStack Pro - Fintech Starter Kit"
            {...register('title')}
            error={errors.title?.message}
            className="text-lg"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Category</label>
          <Select
            value={watch('category') || ''}
            onValueChange={(value) => setValue('category', value, { shouldValidate: true })}
          >
            <SelectTrigger className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 h-auto">
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {categories?.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.category && <span className="text-xs text-red-500 font-medium">{errors.category.message}</span>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price ($)"
            type="number"
            placeholder="49.00"
            {...register('price', { valueAsNumber: true })}
            error={errors.price?.message}
          />
          <Input
            label="Discount Price ($)"
            type="number"
            placeholder="39.00"
            {...register('discount_price', {
              setValueAs: (val) => (val === '' || val === null ? null : Number(val)),
            })}
            error={errors.discount_price?.message}
          />
        </div>

        <div className="col-span-2">
          <Input
            label="Version"
            placeholder="e.g. v1.0.0"
            {...register('version')}
            error={errors.version?.message}
          />
        </div>

        <div className="col-span-2">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Short Description</label>
            <textarea
              className={`w-full rounded-xl border ${
                errors.short_description ? 'border-red-500 focus:ring-red-100' : 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-500/10'
              } bg-gray-50/50 px-4 py-3 text-sm focus:ring-4 outline-none min-h-[120px] transition-all resize-y`}
              placeholder="A brief summary for the product card listing..."
              {...register('short_description')}
            />
            <div className="flex justify-between items-center">
              {errors.short_description && <span className="text-xs text-red-500 font-medium">{errors.short_description.message}</span>}
              <span className="text-xs text-right text-gray-400 ml-auto">Max 160 characters</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderMediaTab = () => (
    <div className="space-y-8 animate-slide-up">
      <div className="border-b border-gray-100 pb-6 mb-6">
        <h3 className="text-xl font-bold text-gray-900 tracking-tight">Media Management</h3>
        <p className="text-sm text-gray-500 mt-1">Upload and manage product images.</p>
      </div>
      
      <div className="group border-2 border-dashed border-gray-200 hover:border-indigo-500 bg-gray-50/50 hover:bg-indigo-50/30 rounded-2xl p-12 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 relative">
        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud size={28} className="text-indigo-600" />
        </div>
        <p className="font-semibold text-gray-900 text-lg">Click or drag images here</p>
        <p className="text-sm text-gray-500 mt-2 max-w-xs">Supports JPG, PNG and GIF. High resolution images recommended.</p>
        <input
          type="file"
          multiple
          accept="image/*"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileSelect}
        />
      </div>

      {previewUrls.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewUrls.map((url, i) => (
            <div
              key={i}
              className={`relative aspect-video bg-gray-100 rounded-xl overflow-hidden border-2 cursor-pointer group shadow-sm transition-all ${
                watch('thumbnailIndex') === i ? 'border-indigo-500 ring-4 ring-indigo-500/10' : 'border-transparent hover:border-gray-300'
              }`}
              onClick={() => setValue('thumbnailIndex', i)}
            >
              <img src={url} className="w-full h-full object-cover" alt={`Preview ${i}`} />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                 <p className="text-white font-bold text-sm flex items-center gap-2">
                    <ImageIcon size={16} /> Set as Thumbnail
                 </p>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  removeFile(i)
                }}
                className="absolute top-2 right-2 bg-white/90 text-gray-700 p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 z-10 shadow-sm transition-colors"
              >
                <Trash2 size={14} />
              </button>
              {watch('thumbnailIndex') === i && (
                <div className="absolute top-2 left-2 bg-indigo-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-md z-10 shadow-sm">
                  MAIN THUMBNAIL
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {previewUrls.length === 0 && (
         <div className="text-center text-gray-400 italic py-8 bg-gray-50 rounded-xl border border-gray-100">No images selected yet.</div>
      )}
      {errors.images && <div className="text-center text-sm text-red-500 font-medium mt-2 bg-red-50 py-2 rounded-lg">{errors.images.message}</div>}
    </div>
  )

  const renderTechTab = () => {
    const currentTechIds = watch('techIds') || []
    const selectedTechs = technologies?.filter((t) => currentTechIds.includes(t.id)) || []
    const availableTechs = technologies?.filter((t) => !currentTechIds.includes(t.id)) || []

    const { ref: fileTreeRef, ...fileTreeRest } = register('tech_details.file_tree')

    const insertTreeChar = (char: string) => {
      const textarea = fileTreeInputRef.current
      if (!textarea) return

      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const scrollTop = textarea.scrollTop
      const text = getValues('tech_details.file_tree') || ''
      const newText = text.substring(0, start) + char + text.substring(end)

      setValue('tech_details.file_tree', newText, { shouldDirty: true })

      setTimeout(() => {
        textarea.focus()
        textarea.setSelectionRange(start + char.length, start + char.length)
        textarea.scrollTop = scrollTop
      }, 0)
    }

    const formatTree = () => {
      const textarea = fileTreeInputRef.current
      const scrollTop = textarea?.scrollTop || 0
      const text = getValues('tech_details.file_tree') || ''
      const lines = text.split('\n')

      const parsedLines = lines.map((line) => {
        const commentIndex = line.indexOf('#')
        let content = ''
        let comment = null

        if (commentIndex === -1) {
          content = line.trimEnd()
        } else {
          content = line.substring(0, commentIndex).trimEnd()
          comment = line.substring(commentIndex + 1).trim()
        }

        // Normalize tree characters spacing: ensure exactly one space after ├── and └──
        // This fixes both missing spaces and multiple spaces
        content = content.replace(/(├──|└──)\s*/, '$1 ')

        return { content, comment }
      })

      const maxContentLength = Math.max(...parsedLines.map((l) => l.content.length))

      const formattedLines = parsedLines.map((l) => {
        if (!l.comment) return l.content
        const padding = ' '.repeat(maxContentLength - l.content.length + 4)
        return `${l.content}${padding}# ${l.comment}`
      })

      const newText = formattedLines.join('\n')
      setValue('tech_details.file_tree', newText, { shouldDirty: true })

      if (textarea) {
        setTimeout(() => {
          textarea.scrollTop = scrollTop
        }, 0)
      }
    }

    return (
      <div className="space-y-8 animate-slide-up">
        <div className="border-b border-gray-100 pb-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 tracking-tight">Technical Specifications</h3>
          <p className="text-sm text-gray-500 mt-1">Define stack, file structure and requirements.</p>
        </div>

        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-gray-700">Tech Stack</label>
          {errors.techIds && <span className="text-xs text-red-500 font-medium">{errors.techIds.message}</span>}
          {!selectedCategoryId ? (
            <div className="text-sm text-gray-500 italic bg-gray-50 p-4 rounded-lg border border-gray-100">
              Please select a category first to see available technologies.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2 p-4 border border-gray-200 rounded-xl min-h-[60px] bg-gray-50/30">
                {selectedTechs.length === 0 && (
                  <span className="text-sm text-gray-400 italic self-center">No technologies selected.</span>
                )}
                {selectedTechs.map((tech) => {
                  const TechIcon = getIcon(tech.icon || 'Layers')
                  return (
                    <div
                      key={tech.id}
                      className="pl-3 pr-2 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 shadow-sm bg-white border border-gray-200 text-gray-700 group hover:border-indigo-300 transition-colors"
                    >
                      <TechIcon size={14} className="text-indigo-600" />
                      {tech.name}
                      <button
                        type="button"
                        onClick={() => {
                          setValue(
                            'techIds',
                            currentTechIds.filter((id) => id !== tech.id),
                          )
                        }}
                        className="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded p-0.5 transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )
                })}
              </div>

              <Select
                value=""
                onValueChange={(value) => {
                  const val = Number(value)
                  if (val) {
                    setValue('techIds', [...currentTechIds, val])
                  }
                }}
              >
                <SelectTrigger className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 h-auto">
                  <SelectValue placeholder="+ Add Technology" />
                </SelectTrigger>
                <SelectContent>
                  {availableTechs.map((tech) => (
                    <SelectItem key={tech.id} value={tech.id.toString()}>
                      {tech.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-700">File Tree Structure</label>
            <button
              type="button"
              onClick={() => {
                const template = `/src
  ├── components/
  │   ├── ui/
  │   └── layout/
  ├── pages/
  │   ├── home.tsx
  │   └── about.tsx
  ├── lib/
  │   └── utils.ts
  └── styles/
      └── globals.css`
                setValue('tech_details.file_tree', template)
              }}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1.5 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors"
            >
              <FilePlus size={14} /> Insert Template
            </button>
          </div>

          <div className="flex gap-1 bg-gray-900 p-2 rounded-t-xl border-b border-gray-800 overflow-x-auto">
            <button
              type="button"
              onClick={() => insertTreeChar('│   ')}
              className="px-3 py-1.5 bg-gray-800 text-gray-300 text-xs font-mono rounded hover:bg-gray-700 transition-colors border border-gray-700"
              title="Vertical Line"
            >
              │
            </button>
            <button
              type="button"
              onClick={() => insertTreeChar('├── ')}
              className="px-3 py-1.5 bg-gray-800 text-gray-300 text-xs font-mono rounded hover:bg-gray-700 transition-colors border border-gray-700"
              title="Branch"
            >
              ├──
            </button>
            <button
              type="button"
              onClick={() => insertTreeChar('└── ')}
              className="px-3 py-1.5 bg-gray-800 text-gray-300 text-xs font-mono rounded hover:bg-gray-700 transition-colors border border-gray-700"
              title="Last Branch"
            >
              └──
            </button>
            <div className="w-px bg-gray-700 mx-2" />
            <button
              type="button"
              onClick={() => insertTreeChar('    ')}
              className="px-3 py-1.5 bg-gray-800 text-gray-300 text-xs font-mono rounded hover:bg-gray-700 transition-colors border border-gray-700"
              title="Indent (4 spaces)"
            >
              Tab
            </button>
            <div className="w-px bg-gray-700 mx-2" />
            <button
              type="button"
              onClick={formatTree}
              className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded hover:bg-indigo-500 transition-colors flex items-center gap-1.5 ml-auto"
              title="Auto Format & Align Comments"
            >
              <Wand2 size={12} /> Format
            </button>
          </div>

          <textarea
            className={`w-full rounded-b-xl rounded-t-none bg-gray-950 text-emerald-400 font-mono text-sm p-6 min-h-[400px] outline-none leading-relaxed resize-y ${
              errors.tech_details?.file_tree ? 'border-2 border-red-500' : ''
            }`}
            placeholder={`/src\n  ├── components/\n  └── pages/`}
            {...fileTreeRest}
            ref={(e) => {
              fileTreeRef(e)
              fileTreeInputRef.current = e
            }}
          />
          <div className="flex justify-between items-center">
            <p className="text-xs text-gray-400">
              Use the toolbar above to easily insert tree structure characters.
            </p>
            {errors.tech_details?.file_tree && <span className="text-xs text-red-500 font-medium">{errors.tech_details.file_tree.message}</span>}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-sm font-bold text-gray-900">System Requirements</h4>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => appendRequirement({ label: '', value: '' })}
                className="h-8 text-xs"
              >
                + Add
              </Button>
            </div>
            <div className="space-y-3">
              {errors.tech_details?.requirements && (
                <p className="text-xs text-red-500 mb-2">{errors.tech_details.requirements.message}</p>
              )}
              {requirementFields.map((field, idx) => (
                <div key={field.id} className="flex gap-2">
                  <input
                    className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    placeholder="Label (e.g. Node.js)"
                    {...register(`tech_details.requirements.${idx}.label` as const)}
                  />
                  <input
                    className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    placeholder="Value (e.g. v18+)"
                    {...register(`tech_details.requirements.${idx}.value` as const)}
                  />
                  <button type="button" onClick={() => removeRequirement(idx)} className="text-gray-400 hover:text-red-500 p-2">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {requirementFields.length === 0 && <p className="text-xs text-gray-400 italic text-center py-4">No requirements added.</p>}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-sm font-bold text-gray-900">Dependencies</h4>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => appendDependency({ name: '', version: '', desc: '' })}
                className="h-8 text-xs"
              >
                + Add
              </Button>
            </div>
            <div className="space-y-3">
              {errors.tech_details?.dependencies && (
                <p className="text-xs text-red-500 mb-2">{errors.tech_details.dependencies.message}</p>
              )}
              {dependencyFields.map((field, idx) => (
                <div key={field.id} className="flex gap-2">
                  <input
                    className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    placeholder="Name"
                    {...register(`tech_details.dependencies.${idx}.name` as const)}
                  />
                  <input
                    className="w-20 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    placeholder="Ver"
                    {...register(`tech_details.dependencies.${idx}.version` as const)}
                  />
                  <input
                    className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 bg-gray-50 focus:bg-white focus:border-indigo-500 outline-none transition-all"
                    placeholder="Description"
                    {...register(`tech_details.dependencies.${idx}.desc` as const)}
                  />
                  <button type="button" onClick={() => removeDependency(idx)} className="text-gray-400 hover:text-red-500 p-2">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
              {dependencyFields.length === 0 && <p className="text-xs text-gray-400 italic text-center py-4">No dependencies added.</p>}
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderMarketingTab = () => {
    const features = watch('features_list')

    return (
      <div className="space-y-8 animate-slide-up">
        <div className="border-b border-gray-100 pb-6 mb-6 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-gray-900 tracking-tight">Marketing Features</h3>
            <p className="text-sm text-gray-500 mt-1">Highlight key features with cards.</p>
          </div>
          <Button onClick={() => appendFeature({ title: '', description: '', icon: 'Zap' })} className="shadow-md shadow-indigo-500/20">
            <Plus size={16} /> Add Feature
          </Button>
        </div>

        {errors.features_list && <p className="text-xs text-red-500 mb-4 font-medium bg-red-50 p-2 rounded-lg">{errors.features_list.message}</p>}

        <div className="grid grid-cols-1 gap-6">
          {featureFields.map((field, idx) => {
            const currentFeature = features?.[idx]
            const iconName = currentFeature?.icon || 'Zap'
            const IconComponent = getIcon(iconName)

            return (
              <div
                key={field.id}
                className="p-6 rounded-2xl border border-gray-200 bg-white hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/5 transition-all duration-300 relative group"
              >
                <div className="flex gap-6 items-start">
                  <div className="shrink-0">
                    <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 border border-indigo-100 shadow-sm group-hover:scale-110 transition-transform duration-300">
                      <IconComponent size={32} strokeWidth={1.5} />
                    </div>
                    <p className="text-[10px] text-center text-gray-400 mt-2 font-mono truncate max-w-16 bg-gray-50 rounded py-0.5">
                      {iconName}
                    </p>
                  </div>

                  <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-2 md:col-span-1">
                      <label className="text-xs font-bold text-gray-500 mb-2 block uppercase tracking-wider">Feature Title</label>
                      <Input
                        placeholder="e.g. Fast Performance"
                        className="bg-gray-50/50 focus:bg-white transition-colors border-gray-200"
                        {...register(`features_list.${idx}.title` as const)}
                        error={errors.features_list?.[idx]?.title?.message}
                      />
                    </div>

                    <div className="col-span-2 md:col-span-1">
                      <label className="text-xs font-bold text-gray-500 mb-2 block uppercase tracking-wider">Icon Name (Lucide)</label>
                      <div className="relative">
                        <Input
                          placeholder="e.g. Zap, Shield, Star"
                          className="bg-gray-50/50 focus:bg-white transition-colors pl-10 border-gray-200"
                          {...register(`features_list.${idx}.icon` as const)}
                          error={errors.features_list?.[idx]?.icon?.message}
                        />
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                          <IconComponent size={16} />
                        </div>
                      </div>
                    </div>

                    <div className="col-span-2">
                      <label className="text-xs font-bold text-gray-500 mb-2 block uppercase tracking-wider">Description</label>
                      <textarea
                        className={`w-full rounded-xl border ${
                          errors.features_list?.[idx]?.description ? 'border-red-500' : 'border-gray-200'
                        } bg-gray-50/50 px-4 py-3 text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none min-h-[100px] focus:bg-white transition-all resize-none`}
                        placeholder="Briefly describe this feature..."
                        {...register(`features_list.${idx}.description` as const)}
                      />
                      {errors.features_list?.[idx]?.description && <span className="text-xs text-red-500 font-medium mt-1 block">{errors.features_list[idx]?.description?.message}</span>}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeFeature(idx)}
                  className="absolute top-4 right-4 text-gray-300 hover:text-red-500 p-2 rounded-full hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            )
          })}

          {featureFields.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/30 flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-gray-400">
                <Zap size={32} strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-gray-900 font-bold text-lg">No features added yet</p>
                <p className="text-sm text-gray-500 mt-1">Add features to highlight what makes your product special.</p>
              </div>
              <Button
                variant="secondary"
                onClick={() => appendFeature({ title: '', description: '', icon: 'Zap' })}
                className="mt-2"
              >
                <Plus size={16} /> Add First Feature
              </Button>
            </div>
          )}
        </div>
      </div>
    )
  }

  const renderRichTab = () => {
    const calloutIconName = watch('editor_content.callout.icon')
    const CalloutIcon = getIcon(calloutIconName || 'Info')

    return (
      <div className="space-y-8 animate-slide-up">
        <div className="border-b border-gray-100 pb-6 mb-6">
          <h3 className="text-xl font-bold text-gray-900 tracking-tight">Rich Content Editor</h3>
          <p className="text-sm text-gray-500 mt-1">Create the detailed product description.</p>
        </div>

        <Input
          label="Main Heading"
          placeholder="e.g. The Ultimate Dashboard Kit"
          {...register('editor_content.heading')}
          error={errors.editor_content?.heading?.message}
          className="text-lg font-semibold"
        />

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Highlights (Bullet Points)</label>
          {errors.editor_content?.highlights && <span className="text-xs text-red-500 font-medium">{errors.editor_content.highlights.message}</span>}
          <div className={`flex flex-wrap gap-2 p-4 border rounded-xl min-h-[60px] bg-white focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10 transition-all ${
            errors.editor_content?.highlights ? 'border-red-500' : 'border-gray-200'
          }`}>
            {(highlights || []).map((h) => (
              <span
                key={h}
                className="bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5"
              >
                {h}{' '}
                <button type="button" onClick={() => removeHighlight(h)} className="hover:text-emerald-900">
                  <X size={12} />
                </button>
              </span>
            ))}
            <input
              className="flex-1 outline-none text-sm min-w-[150px] bg-transparent placeholder:text-gray-400"
              placeholder="Type & Enter to add point..."
              value={highlightInput}
              onChange={(e) => setHighlightInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  addHighlight()
                }
              }}
            />
          </div>
        </div>

        <div className="bg-linear-to-br from-blue-50 to-indigo-50/50 p-6 rounded-2xl border border-blue-100/50 shadow-sm">
          <h4 className="text-sm font-bold text-blue-900 mb-4 flex items-center gap-2">
            <Info size={16} /> Special Callout Box
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              placeholder="Callout Title"
              {...register('editor_content.callout.title')}
              error={errors.editor_content?.callout?.title?.message}
              className="bg-white"
            />

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Color Theme</label>
              <Select
                value={watch('editor_content.callout.color') || 'indigo'}
                onValueChange={(value) => setValue('editor_content.callout.color', value as any, { shouldValidate: true })}
              >
                <SelectTrigger className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 h-auto">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="indigo">Indigo (Info)</SelectItem>
                  <SelectItem value="yellow">Yellow (Warning)</SelectItem>
                  <SelectItem value="green">Green (Success)</SelectItem>
                  <SelectItem value="red">Red (Danger)</SelectItem>
                  <SelectItem value="purple">Purple (Tip)</SelectItem>
                  <SelectItem value="gray">Gray (Note)</SelectItem>
                </SelectContent>
              </Select>
              {errors.editor_content?.callout?.color && <span className="text-xs text-red-500 font-medium">{errors.editor_content.callout.color.message}</span>}
            </div>

            <div className="col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">Icon & Content</label>
              <div className="flex gap-4 items-start">
                <div className="w-14 h-14 shrink-0 bg-white rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 shadow-sm">
                  <CalloutIcon size={24} />
                </div>
                <div className="flex-1 space-y-4">
                  <Input
                    placeholder="Icon Name (e.g. Info, ShieldCheck)"
                    {...register('editor_content.callout.icon')}
                    error={errors.editor_content?.callout?.icon?.message}
                    className="bg-white"
                  />
                  <div className="flex flex-col gap-1">
                    <textarea
                      className={`w-full border rounded-xl p-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 min-h-[100px] bg-white transition-all ${
                        errors.editor_content?.callout?.content ? 'border-red-500' : 'border-gray-200'
                      }`}
                      placeholder="Callout content..."
                      {...register('editor_content.callout.content')}
                    />
                    {errors.editor_content?.callout?.content && <span className="text-xs text-red-500 font-medium">{errors.editor_content.callout.content.message}</span>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Main Content</label>
          <div className={`border rounded-xl overflow-hidden bg-white shadow-sm ${
            errors.editor_content?.content ? 'border-red-500' : 'border-gray-200'
          }`}>
            <div className="bg-gray-50 border-b border-gray-200 px-4 py-2.5 flex gap-2">
              <button type="button" className="p-1.5 hover:bg-gray-200 rounded-md font-bold text-gray-700 transition-colors">
                B
              </button>
              <button type="button" className="p-1.5 hover:bg-gray-200 rounded-md italic text-gray-700 transition-colors">
                I
              </button>
              <div className="w-px bg-gray-300 mx-2 my-1" />
              <button type="button" className="p-1.5 hover:bg-gray-200 rounded-md text-xs font-medium text-gray-700 transition-colors">
                H1
              </button>
              <button type="button" className="p-1.5 hover:bg-gray-200 rounded-md text-xs font-medium text-gray-700 transition-colors">
                H2
              </button>
            </div>
            <textarea
              className="w-full p-6 min-h-[400px] outline-none text-gray-700 leading-relaxed resize-y"
              placeholder="Write your rich description here..."
              {...register('editor_content.content')}
            />
          </div>
          {errors.editor_content?.content && <span className="text-xs text-red-500 font-medium">{errors.editor_content.content.message}</span>}
        </div>
      </div>
    )
  }

  const renderActiveTab = () => {
    switch (activeTab) {
      case 1:
        return renderGeneralTab()
      case 2:
        return renderMediaTab()
      case 3:
        return renderTechTab()
      case 4:
        return renderMarketingTab()
      case 5:
        return renderRichTab()
      default:
        return null
    }
  }

  if (isProductLoading && isEdit) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-56" />
        <Skeleton className="h-[400px] w-full" />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] animate-fade-in max-w-[1600px] mx-auto w-full">
      <div className="flex justify-between items-center mb-8 px-1">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate(ROUTES.products)} 
            className="p-2.5 hover:bg-white hover:shadow-sm border border-transparent hover:border-gray-200 rounded-xl text-gray-500 transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{isEdit ? 'Edit Product' : 'Create Product'}</h2>
            <p className="text-sm text-gray-500 mt-1">
              {isEdit ? `Updating: ${productData?.title ?? ''}` : 'Add a new product to your catalog.'}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={() => navigate(ROUTES.products)} className="text-gray-500 hover:text-gray-700">
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit(onSubmit, onInvalid)} 
            disabled={productMutation.isPending}
            className="shadow-lg shadow-indigo-500/20"
          >
            {productMutation.isPending ? <Spinner /> : <Save size={18} />} 
            {isEdit ? 'Save Changes' : 'Publish Product'}
          </Button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-8 overflow-hidden">
        <div className="w-full lg:w-64 shrink-0 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto pb-2 lg:pb-0 px-1">
          {STEPS.map((step) => (
            <button
              key={step.id}
              onClick={() => setActiveTab(step.id)}
              className={`text-left px-4 py-3.5 rounded-xl transition-all flex items-center gap-3 group min-w-[200px] lg:min-w-0 ${
                activeTab === step.id
                  ? 'bg-white text-indigo-600 shadow-sm ring-1 ring-gray-200/60'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <div
                className={`p-2 rounded-lg shrink-0 transition-colors ${
                  activeTab === step.id
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'bg-gray-100 text-gray-500 group-hover:bg-white group-hover:text-gray-700'
                }`}
              >
                <step.icon size={18} />
              </div>
              <div>
                <p className="font-semibold text-sm">{step.label}</p>
                <p className="text-[11px] text-gray-400 hidden xl:block mt-0.5">{step.description}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto pr-1 pb-10">
          <Card className="p-6 sm:p-8 min-h-full relative shadow-sm border-gray-200/60 bg-white/80 backdrop-blur-sm">
            {renderActiveTab()}
          </Card>
        </div>
      </div>

    </div>
  )
}

const Spinner = () => (
  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
  </svg>
)
