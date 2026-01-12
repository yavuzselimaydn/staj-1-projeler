import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useForm, type Resolver, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  AlertTriangle,
  ArrowLeftCircle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight as ChevronRightIcon,
  FilePlus,
  FileText,
  FolderPlus,
  GripVertical,
  Library,
  Terminal,
  Trash,
  Type as TypeIcon,
  Sparkles,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { queryKeys } from '@/constants/queryKeys'
import { adminApi } from '@/services/adminApi'
import type { DocProject } from '@/types/admin'
import { toast } from 'sonner'
import {
  docProjectSchema,
  docProjectDefault,
  type DocProjectForm,
  type DocSectionForm,
  type DocBlockForm,
  type DocPageForm,
} from '@/types/schemas/docsSchema'

const autoResize = (e: React.FormEvent<HTMLTextAreaElement>) => {
  const target = e.currentTarget
  target.style.height = 'auto'
  target.style.height = `${target.scrollHeight}px`
}

const toFormFromApi = (doc: DocProject): DocProjectForm => {
  const apiData = doc as {
    productName?: string
    version?: string
    pages?: Record<string, {
      id: string
      title: string
      description: string
      blocks: Array<{
        id?: string
        type: 'text' | 'code' | 'alert' | 'heading' | 'list'
        content: string | string[]
        title?: string
        variant?: string
        language?: string
      }>
    }>
  }
  
  const pagesMap = apiData.pages || {}
  
  return {
    id: doc.id || 'proj-loaded',
    name: apiData.productName || doc.name || 'Documentation',
    version: apiData.version || 'v1.0',
    updated: doc.updated || 'Just now',
    status: doc.status || 'Draft',
    sections: (doc.sections || []).map((section, secIdx) => {
      const items = (section as { items?: Array<{ id: string; title: string }> }).items || []
      const pages: DocPageForm[] = items
        .map((item) => {
          const apiPage = pagesMap[item.id]
          if (!apiPage) return null
          
          return {
            id: apiPage.id || item.id,
            title: apiPage.title || item.title,
            description: apiPage.description || '',
            blocks: (apiPage.blocks || []).map((block, idx) => {
              const validVariants = ['info', 'warning', 'success', 'error']
              
              // For code blocks: only set language, never variant
              if (block.type === 'code') {
                return {
                  id: block.id || `block-${idx}`,
                  type: block.type,
                  content: block.content || '',
                  title: block.title,
                  language: block.variant || block.language || 'bash',
                }
              }
              
              // For alert blocks: only set variant if valid, never language
              if (block.type === 'alert') {
                return {
                  id: block.id || `block-${idx}`,
                  type: block.type,
                  content: block.content || '',
                  title: block.title,
                  variant: (block.variant && validVariants.includes(block.variant)) 
                    ? (block.variant as DocBlockForm['variant']) 
                    : 'info',
                }
              }
              
              // For other blocks: no variant or language
              return {
                id: block.id || `block-${idx}`,
                type: block.type,
                content: block.content || '',
                title: block.title,
              }
            }) as DocBlockForm[],
          }
        })
        .filter((p): p is DocPageForm => p !== null)
      
      return {
        id: section.id || section.title || `sec-${secIdx}`,
        title: section.title || 'Untitled Section',
        pages,
      }
    }) as DocSectionForm[],
  }
}

const toApiPayload = (form: DocProjectForm) => {
  const pages: Record<string, {
    id: string
    title: string
    description: string
    blocks: Array<{
      type: string
      content: string | string[]
      title?: string
      variant?: string
    }>
  }> = {}
  
  form.sections.forEach((section) => {
    ;(section.pages || []).forEach((page) => {
      pages[page.id] = {
        id: page.id,
        title: page.title,
        description: page.description,
        blocks: (page.blocks || []).map((block) => {
          // Base block structure - only type and content are required
          const apiBlock: {
            type: string
            content: string | string[]
            title?: string
            variant?: string
          } = {
            type: block.type,
            content: block.content,
          }
          
          // Add optional fields only if they exist
          if (block.title) {
            apiBlock.title = block.title
          }
          
          // Handle variant/language mapping
          // For code blocks: use language field and send as 'variant' to API
          if (block.type === 'code' && block.language) {
            apiBlock.variant = block.language
          } 
          // For alert blocks: use variant field
          else if (block.type === 'alert' && block.variant) {
            apiBlock.variant = block.variant
          }
          
          return apiBlock
        }),
      }
    })
  })

  return {
    version: form.version,
    sections: form.sections.map((section) => ({
      title: section.title,
      items: (section.pages || []).map((page) => ({ id: page.id, title: page.title })),
    })),
    pages,
  }
}

export const DocsPage = () => {
  const [deleteModal, setDeleteModal] = useState(false)
  const queryClient = useQueryClient()

  const { data: products = [] } = useQuery({
    queryKey: queryKeys.docs,
    queryFn: () => adminApi.fetchDocProducts(),
  })

  const [selectedProductId, setSelectedProductId] = useState<number | null>(null)
  const [activePageId, setActivePageId] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (products.length > 0 && !selectedProductId) {
      setSelectedProductId(products[0].id)
    }
  }, [products, selectedProductId])

  const {
    handleSubmit,
    reset,
    watch,
    setValue,
  } = useForm<DocProjectForm>({
    resolver: zodResolver(docProjectSchema) as Resolver<DocProjectForm>,
    defaultValues: docProjectDefault,
  })

  const docQuery = useQuery<DocProject>({
    queryKey: [...queryKeys.docs, selectedProductId ?? 0],
    queryFn: () => adminApi.fetchDocumentation((selectedProductId ?? 0) as number),
    enabled: Boolean(selectedProductId),
    retry: false, // 404 durumunda tekrar denemesin
  })

  useEffect(() => {
    if (docQuery.data) {
      reset(toFormFromApi(docQuery.data))
      const firstPage = docQuery.data.sections?.[0]?.pages?.[0]
      setActivePageId(firstPage?.id)
      // Auto-resize all textareas after data load
      setTimeout(() => {
        document.querySelectorAll('textarea').forEach((t) => {
          t.style.height = 'auto'
          t.style.height = `${t.scrollHeight}px`
        })
      }, 100)
    } else if (docQuery.isError) {
      // 404 veya hata durumunda form'u temizle
      reset(docProjectDefault)
      setActivePageId(undefined)
    }
  }, [docQuery.data, docQuery.isError, reset])

  // Check if documentation exists for the selected product
  // 404 hatası varsa veya data yoksa, dokümantasyon yok demektir
  const hasExistingDoc = !docQuery.isError && docQuery.data && (
    docQuery.data.id || 
    (docQuery.data as any).version || 
    (docQuery.data.sections && docQuery.data.sections.length > 0)
  )

  const upsertMutation = useMutation({
    mutationFn: (payload: DocProjectForm) => {
      console.log('🚀 Mutation started with payload:', payload)
      const apiPayload = toApiPayload(payload) as unknown as DocProject
      console.log('📦 API Payload prepared:', apiPayload)
      console.log('🔍 selectedProductId:', selectedProductId)
      console.log('🔍 docQuery.data:', docQuery.data)
      console.log('🔍 hasExistingDoc:', hasExistingDoc)
      
      if (hasExistingDoc) {
        console.log('✏️ Updating documentation...')
        return adminApi.updateDocumentation(selectedProductId as number, apiPayload)
      }
      console.log('➕ Creating new documentation...')
      return adminApi.createDocumentation(selectedProductId as number, apiPayload)
    },
    onSuccess: () => {
      console.log('✅ Mutation successful!')
      toast.success('Documentation saved successfully')
      queryClient.invalidateQueries({ queryKey: queryKeys.docs })
    },
    onError: (error) => {
      console.error('❌ Mutation failed:', error)
      toast.error('Failed to save documentation')
    },
  })

  const deleteMutation = useMutation({
    mutationFn: () => adminApi.deleteDocumentation(selectedProductId as number),
    onSuccess: () => {
      reset(docProjectDefault)
      setDeleteModal(false)
      toast.success('Documentation deleted successfully')
      queryClient.invalidateQueries({ queryKey: queryKeys.docs })
    },
    onError: () => {
      setDeleteModal(false)
      toast.error('Failed to delete documentation')
    },
  })

  const sections = watch('sections') || []

  const firstPageId = sections[0]?.pages?.[0]?.id

  useEffect(() => {
    if (!activePageId && firstPageId) {
      setActivePageId(firstPageId)
    }
  }, [activePageId, firstPageId])

  useEffect(() => {
    // Auto-resize all textareas when active page changes
    setTimeout(() => {
      document.querySelectorAll('textarea').forEach((t) => {
        t.style.height = 'auto'
        t.style.height = `${t.scrollHeight}px`
      })
    }, 100)
  }, [activePageId, sections])

  const activeSection = sections.find((section) => section.pages?.some((p) => p.id === activePageId)) || sections[0]
  const activePage = activeSection?.pages?.find((p) => p.id === activePageId) || activeSection?.pages?.[0] || null

  const addSection = () => {
    const newSec: DocSectionForm = { id: `sec-${Date.now()}`, title: 'New Section', pages: [] }
    setValue('sections', [...sections, newSec], { shouldDirty: true })
  }

  const deleteSection = (secId: string) => {
    if (!window.confirm('Delete section?')) return
    const filtered = sections.filter((s) => s.id !== secId)
    setValue('sections', filtered, { shouldDirty: true })
  }

  const addPage = (secId: string) => {
    const newPage: DocPageForm = { id: `page-${Date.now()}`, title: 'Untitled', description: '', blocks: [] }
    const updated = sections.map((s) => (s.id === secId ? { ...s, pages: [...(s.pages || []), newPage] } : s))
    setValue('sections', updated, { shouldDirty: true })
    setActivePageId(newPage.id)
  }

  const deletePage = (secId: string, pageId: string) => {
    if (!window.confirm('Delete page?')) return
    const updated = sections.map((s) =>
      s.id === secId ? { ...s, pages: (s.pages || []).filter((p) => p.id !== pageId) } : s,
    )
    setValue('sections', updated, { shouldDirty: true })
    if (activePageId === pageId) {
      setActivePageId(undefined)
    }
  }

  const addBlock = (type: DocBlockForm['type']) => {
    if (!activeSection || !activePage) return
    const newBlock: DocBlockForm = {
      id: `b-${Date.now()}`,
      type,
      content: type === 'list' ? [] : '',
      title: type === 'heading' ? 'New Heading' : undefined,
      variant: type === 'alert' ? 'info' : undefined,
      language: type === 'code' ? 'bash' : undefined,
    } as DocBlockForm
    const updatedSections = sections.map((section) => {
      if (section.id !== activeSection.id) return section
      return {
        ...section,
        pages: (section.pages || []).map((page) =>
          page.id === activePage.id ? { ...page, blocks: [...(page.blocks || []), newBlock] } : page,
        ),
      }
    })
    setValue('sections', updatedSections, { shouldDirty: true })
    setTimeout(() => {
      document.querySelectorAll('textarea').forEach((t) => {
        t.style.height = 'auto'
        t.style.height = `${t.scrollHeight}px`
      })
    }, 50)
  }

  const updateBlock = (blockId: string, field: keyof DocBlockForm, value: string) => {
    if (!activeSection || !activePage) return
    const updatedSections = sections.map((section) => {
      if (section.id !== activeSection.id) return section
      return {
        ...section,
        pages: (section.pages || []).map((page) =>
          page.id === activePage.id
            ? {
                ...page,
                blocks: (page.blocks || []).map((b) => {
                  if (b.id !== blockId) return b
                  // Handle list content (parse JSON string back to array)
                  if (field === 'content' && b.type === 'list') {
                    try {
                      return { ...b, [field]: JSON.parse(value) }
                    } catch {
                      return { ...b, [field]: value }
                    }
                  }
                  return { ...b, [field]: value }
                }),
              }
            : page,
        ),
      }
    })
    setValue('sections', updatedSections, { shouldDirty: true })
  }

  const removeBlock = (blockId: string) => {
    if (!activeSection || !activePage) return
    const updatedSections = sections.map((section) => {
      if (section.id !== activeSection.id) return section
      return {
        ...section,
        pages: (section.pages || []).map((page) =>
          page.id === activePage.id ? { ...page, blocks: (page.blocks || []).filter((b) => b.id !== blockId) } : page,
        ),
      }
    })
    setValue('sections', updatedSections, { shouldDirty: true })
  }

  const moveBlock = (blockId: string, dir: -1 | 1) => {
    if (!activeSection || !activePage) return
    const blocks = activePage.blocks || []
    const idx = blocks.findIndex((b) => b.id === blockId)
    if (idx === -1 || (dir === -1 && idx === 0) || (dir === 1 && idx === blocks.length - 1)) return
    const newBlocks = [...blocks]
    ;[newBlocks[idx], newBlocks[idx + dir]] = [newBlocks[idx + dir], newBlocks[idx]]
    const updatedSections = sections.map((section) => {
      if (section.id !== activeSection.id) return section
      return {
        ...section,
        pages: (section.pages || []).map((page) =>
          page.id === activePage.id ? { ...page, blocks: newBlocks } : page,
        ),
      }
    })
    setValue('sections', updatedSections, { shouldDirty: true })
  }

  const onSubmit: SubmitHandler<DocProjectForm> = (values) => {
    console.log('📝 Form submitted with values:', values)
    console.log('🎯 selectedProductId:', selectedProductId)
    if (!selectedProductId) {
      console.warn('⚠️ No product selected, aborting submit')
      return
    }
    console.log('🔄 Triggering mutation...')
    upsertMutation.mutate(values)
  }

  const onInvalidSubmit = (errors: any) => {
    console.error('❌ Form validation failed:', errors)
  }

  const updatePageMeta = (field: keyof DocPageForm, value: string) => {
    if (!activeSection || !activePage) return
    const updatedSections = sections.map((section) => {
      if (section.id !== activeSection.id) return section
      return {
        ...section,
        pages: (section.pages || []).map((page) =>
          page.id === activePage.id ? { ...page, [field]: value } : page,
        ),
      }
    })
    setValue('sections', updatedSections, { shouldDirty: true })
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6 rounded-2xl border border-indigo-100/50">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Library className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Documentation</h1>
            <p className="text-sm text-gray-600">Create and manage product documentation</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={selectedProductId?.toString() ?? ''}
            onValueChange={(value) => setSelectedProductId(Number(value))}
          >
            <SelectTrigger className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white shadow-sm transition-all h-auto w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {products.map((p) => (
                <SelectItem key={p.id} value={p.id.toString()}>
                  {p.name} ({p.version})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button 
            variant="secondary" 
            onClick={() => setDeleteModal(true)} 
            disabled={!selectedProductId || !hasExistingDoc}
          >
            <Trash size={16} />
            Delete
          </Button>
          <Button 
            onClick={() => {
              console.log('🖱️ Save button clicked!')
              console.log('📋 Current sections:', sections)
              handleSubmit(onSubmit, onInvalidSubmit)()
            }} 
            disabled={upsertMutation.isPending}
          >
            <SaveIcon />
            {upsertMutation.isPending ? 'Saving...' : (hasExistingDoc ? 'Update' : 'Save')}
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 gap-6 overflow-hidden">
        <Card className="w-full md:w-72 flex flex-col overflow-hidden border border-gray-200 shadow-sm">
          <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100/50 flex justify-between items-center">
            <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2">
              <FileText size={16} className="text-indigo-600" />
              Structure
            </h3>
            <button 
              onClick={addSection} 
              className="text-indigo-600 hover:bg-indigo-100 p-1.5 rounded-lg transition-colors" 
              title="Add Section"
            >
              <FolderPlus size={16} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {sections.map((section) => (
              <div key={section.id} className="mb-2">
                <div className="group flex items-center gap-1 px-2 py-1.5 rounded hover:bg-gray-50 text-gray-700">
                  <ChevronDown size={14} className="text-gray-400" />
                  <input
                    className="flex-1 text-xs font-bold uppercase tracking-wide cursor-pointer bg-transparent border-none outline-none"
                    value={section.title}
                    onChange={(e) => {
                      const updated = sections.map(s => s.id === section.id ? { ...s, title: e.target.value } : s)
                      setValue('sections', updated, { shouldDirty: true })
                    }}
                  />
                  <div className="hidden group-hover:flex items-center gap-1">
                    <button onClick={() => addPage(section.id)} className="text-gray-400 hover:text-indigo-600">
                      <FilePlus size={14} />
                    </button>
                    <button onClick={() => deleteSection(section.id)} className="text-gray-400 hover:text-red-600">
                      <Trash size={14} />
                    </button>
                  </div>
                </div>
                <div className="ml-2 pl-2 border-l border-gray-100 space-y-0.5 mt-1">
                  {(section.pages || []).map((page) => (
                    <div
                      key={page.id || `${section.id}-${page.title}`}
                      className={`group flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer text-sm transition-all ${
                        activePage?.id === page.id ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                      onClick={() => setActivePageId(page.id)}
                    >
                      <FileText size={14} className={activePage?.id === page.id ? 'text-indigo-500' : 'text-gray-400'} />
                      <span className="flex-1 truncate">{page.title}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          deletePage(section.id, page.id)
                        }}
                        className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  ))}
                  {(section.pages || []).length === 0 && (
                    <div className="text-[10px] text-gray-400 px-4 py-1 italic">No pages yet</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className={`flex-1 flex flex-col overflow-hidden relative ${!activePage ? 'items-center justify-center text-gray-400' : ''}`}>
          {activePage ? (
            <>
              <div className="h-14 border-b border-gray-100 flex justify-between items-center px-8 bg-white/80 backdrop-blur-sm z-10">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <button onClick={() => setActivePageId(undefined)} className="md:hidden mr-2 text-gray-500">
                    <ArrowLeftCircle size={20} />
                  </button>
                  <span className="font-medium text-gray-900">{activeSection?.title}</span>
                  <ChevronRightIcon size={14} />
                  <input
                    className="font-semibold text-gray-900 bg-transparent border-none outline-none"
                    value={activePage.title}
                    onChange={(e) => updatePageMeta('title', e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <span className="text-xs text-gray-300 flex items-center gap-1">
                    <Check size={12} /> Editing
                  </span>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-8 sm:p-12 custom-scrollbar">
                <div className="max-w-3xl mx-auto space-y-8">
                  <div className="space-y-2 mb-8 group">
                    <textarea
                      className="w-full text-lg text-gray-500 placeholder:text-gray-300 border-none outline-none bg-transparent resize-none overflow-hidden"
                      placeholder="Add a brief description..."
                      value={activePage.description}
                      onChange={(e) => updatePageMeta('description', e.target.value)}
                      onInput={autoResize}
                      style={{ minHeight: '40px' }}
                    />
                  </div>
                  <div className="space-y-4">
                    {(activePage.blocks || []).map((block) => (
                      <div key={block.id} className="group relative -ml-10 pl-10 transition-all">
                        <div className="absolute left-0 top-1.5 opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                          <div className="flex flex-col">
                            <button onClick={() => moveBlock(block.id, -1)} className="p-0.5 text-gray-300 hover:text-indigo-500">
                              <ChevronDown size={12} className="rotate-180" />
                            </button>
                            <button onClick={() => moveBlock(block.id, 1)} className="p-0.5 text-gray-300 hover:text-indigo-500">
                              <ChevronDown size={12} />
                            </button>
                          </div>
                          <button className="p-1 text-gray-300 hover:text-gray-600 cursor-grab active:cursor-grabbing">
                            <GripVertical size={14} />
                          </button>
                          <button onClick={() => removeBlock(block.id)} className="p-1 text-gray-300 hover:text-red-500">
                            <Trash size={14} />
                          </button>
                        </div>
                        {block.type === 'text' && (
                          <textarea
                            className="w-full resize-none outline-none text-gray-700 leading-relaxed bg-transparent focus:bg-gray-50 rounded p-2 -ml-2 transition-colors border border-transparent focus:border-gray-100 overflow-hidden"
                            placeholder="Type text here..."
                            value={typeof block.content === 'string' ? block.content : ''}
                            onChange={(e) => updateBlock(block.id, 'content', e.target.value)}
                            onInput={autoResize}
                            style={{ minHeight: '60px' }}
                          />
                        )}
                        {block.type === 'code' && (
                          <div className="rounded-lg overflow-hidden border border-gray-200 shadow-sm bg-slate-900 my-2">
                            <div className="flex justify-between items-center px-4 py-1.5 bg-slate-950/50 border-b border-white/5">
                              <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                              </div>
                              <Select
                                value={block.language || 'bash'}
                                onValueChange={(value) => updateBlock(block.id, 'language', value)}
                              >
                                <SelectTrigger className="bg-transparent text-[10px] text-gray-400 outline-none font-mono uppercase cursor-pointer hover:text-white border-none h-auto p-0 w-auto focus:ring-0">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="bash">BASH</SelectItem>
                                  <SelectItem value="javascript">JS</SelectItem>
                                  <SelectItem value="html">HTML</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <textarea
                              className="w-full bg-transparent p-4 font-mono text-sm text-green-400 outline-none resize-none overflow-hidden"
                              value={typeof block.content === 'string' ? block.content : ''}
                              onChange={(e) => updateBlock(block.id, 'content', e.target.value)}
                              onInput={autoResize}
                              placeholder="// Write code here..."
                              style={{ minHeight: '100px' }}
                            />
                          </div>
                        )}
                        {block.type === 'heading' && (
                          <div className="my-4">
                            <input
                              className="w-full text-2xl font-bold text-gray-900 bg-transparent border-b-2 border-gray-200 outline-none focus:border-indigo-500 pb-2"
                              placeholder="Heading title..."
                              value={block.title || ''}
                              onChange={(e) => updateBlock(block.id, 'title', e.target.value)}
                            />
                          </div>
                        )}
                        {block.type === 'list' && (
                          <div className="my-4 space-y-2">
                            {(Array.isArray(block.content) ? block.content : []).map((item, idx) => (
                              <div key={idx} className="flex gap-2 items-start">
                                <span className="text-indigo-500 mt-1.5">•</span>
                                <textarea
                                  className="flex-1 resize-none outline-none text-gray-700 leading-relaxed bg-transparent focus:bg-gray-50 rounded p-2 border border-transparent focus:border-gray-100 overflow-hidden"
                                  placeholder="List item..."
                                  value={item}
                                  onChange={(e) => {
                                    const newContent = Array.isArray(block.content) ? [...block.content] : []
                                    newContent[idx] = e.target.value
                                    updateBlock(block.id, 'content', JSON.stringify(newContent))
                                  }}
                                  onInput={autoResize}
                                  style={{ minHeight: '50px' }}
                                />
                                <button
                                  onClick={() => {
                                    const newContent = Array.isArray(block.content) ? block.content.filter((_, i) => i !== idx) : []
                                    updateBlock(block.id, 'content', JSON.stringify(newContent))
                                  }}
                                  className="text-gray-400 hover:text-red-500 p-1"
                                >
                                  <Trash size={14} />
                                </button>
                              </div>
                            ))}
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => {
                                const newContent = Array.isArray(block.content) ? [...block.content, ''] : ['']
                                updateBlock(block.id, 'content', JSON.stringify(newContent))
                              }}
                            >
                              + Add Item
                            </Button>
                          </div>
                        )}
                        {block.type === 'alert' && (
                          <div
                            className={`flex gap-3 p-4 rounded-lg border my-2 ${
                              block.variant === 'warning'
                                ? 'bg-amber-50 border-amber-200 text-amber-900'
                                : block.variant === 'error'
                                  ? 'bg-red-50 border-red-200 text-red-900'
                                  : block.variant === 'success'
                                    ? 'bg-green-50 border-green-200 text-green-900'
                                    : 'bg-blue-50 border-blue-200 text-blue-900'
                            }`}
                          >
                            <div className="mt-1">
                              <AlertTriangle size={18} />
                            </div>
                            <div className="flex-1 space-y-2">
                              <input
                                className="w-full bg-transparent border-none outline-none text-sm font-bold mb-2"
                                placeholder="Alert title..."
                                value={block.title || ''}
                                onChange={(e) => updateBlock(block.id, 'title', e.target.value)}
                              />
                              <div className="flex gap-2 mb-2">
                                {['info', 'success', 'warning', 'error'].map((v) => (
                                  <button
                                    key={v}
                                    onClick={() => updateBlock(block.id, 'variant', v)}
                                    className={`w-3 h-3 rounded-full border ${block.variant === v ? 'ring-2 ring-offset-1 ring-gray-300' : 'opacity-50'} ${
                                      v === 'info' ? 'bg-blue-500' : v === 'success' ? 'bg-green-500' : v === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                                    }`}
                                  />
                                ))}
                              </div>
                              <textarea
                                className="w-full bg-transparent resize-none outline-none text-sm overflow-hidden"
                                placeholder="Alert message..."
                                value={typeof block.content === 'string' ? block.content : ''}
                                onChange={(e) => updateBlock(block.id, 'content', e.target.value)}
                                onInput={autoResize}
                                style={{ minHeight: '60px' }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="py-8 border-t border-gray-100 mt-8 group">
                    <div className="flex justify-center gap-2 opacity-50 group-hover:opacity-100 transition-opacity flex-wrap">
                      <Button variant="secondary" size="sm" onClick={() => addBlock('text')}>
                        <TypeIcon size={14} /> Text
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => addBlock('heading')}>
                        <TypeIcon size={14} /> Heading
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => addBlock('list')}>
                        <FileText size={14} /> List
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => addBlock('code')}>
                        <Terminal size={14} /> Code
                      </Button>
                      <Button variant="secondary" size="sm" onClick={() => addBlock('alert')}>
                        <AlertTriangle size={14} /> Alert
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-12">
              <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl flex items-center justify-center mb-6 shadow-lg animate-pulse">
                <BookOpen size={48} className="text-indigo-500" />
              </div>
              <p className="font-bold text-xl text-gray-900 mb-2">No Documentation Yet</p>
              <p className="text-sm text-gray-500 text-center max-w-md mb-8">
                Start building your documentation by creating sections and pages. Add rich content with text, code blocks, and more.
              </p>
              <div className="flex gap-3 flex-wrap justify-center">
                <button 
                  onClick={addSection}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all font-medium"
                >
                  <Sparkles size={18} />
                  Create First Section
                </button>
              </div>
            </div>
          )}
        </Card>
      </div>

      <Dialog open={deleteModal} onOpenChange={(open) => !open && setDeleteModal(false)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Documentation</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this documentation? This action cannot be undone and all content will be permanently removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteModal(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive"
              onClick={() => deleteMutation.mutate()} 
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

const SaveIcon = () => <Check size={16} />
