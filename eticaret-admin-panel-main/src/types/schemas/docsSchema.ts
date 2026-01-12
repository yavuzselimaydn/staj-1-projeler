import { z } from 'zod'

export const docBlockSchema = z.object({
  id: z.coerce.string(),
  type: z.enum(['text', 'code', 'alert', 'heading', 'list']),
  content: z.union([z.string(), z.array(z.string())]).default(''),
  title: z.string().optional(),
  variant: z.enum(['info', 'warning', 'success', 'error']).optional(),
  language: z.string().optional(),
})

export const docPageSchema = z.object({
  id: z.coerce.string(),
  title: z.string().min(1, 'Sayfa başlığı gerekli'),
  description: z.string().default(''),
  blocks: z.array(docBlockSchema).default([]),
})

export const docSectionSchema = z.object({
  id: z.coerce.string(),
  title: z.string().min(1, 'Bölüm adı gerekli'),
  pages: z.array(docPageSchema).default([]),
})

export const docProjectSchema = z.object({
  id: z.coerce.string(),
  name: z.string(),
  version: z.string(),
  updated: z.string().default('Just now'),
  status: z.enum(['Published', 'Draft']).default('Draft'),
  sections: z.array(docSectionSchema).default([]),
})

export type DocBlockForm = z.infer<typeof docBlockSchema>
export type DocPageForm = z.infer<typeof docPageSchema>
export type DocSectionForm = z.infer<typeof docSectionSchema>
export type DocProjectForm = z.infer<typeof docProjectSchema>

export const docProjectDefault: DocProjectForm = {
  id: 'proj-default',
  name: 'Untitled Documentation',
  version: 'v1.0',
  updated: 'Just now',
  status: 'Draft',
  sections: [],
}
