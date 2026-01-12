import { z } from 'zod'

const sectionSchema = z.object({
  id: z.string().min(1, 'Section ID is required'),
  heading: z.string().optional(),
  type: z.enum(['text', 'list', 'quote']).default('text'),
  content: z.string().optional(), // For quote text
  items: z.array(z.object({ value: z.string().min(1, 'Content cannot be empty') })).optional().default([]), // For paragraphs or bullets
})

const benefitSchema = z.object({
  title: z.string().min(1, 'Benefit title is required'),
  description: z.string().min(1, 'Benefit description is required'),
})

export const blogSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(1, 'Title is required'),
  category: z.string().min(1, 'Category is required'),
  username: z.string().min(1, 'Author name is required'),
  date: z.string().min(1, 'Date is required'),
  readTime: z.string().min(1, 'Read time is required'),
  short_desc: z.string().min(1, 'Short description is required'),
  intro: z.string().min(1, 'Introduction is required'),
  sections: z.array(sectionSchema).min(1, 'At least one section is required'),
  keyBenefits: z.array(benefitSchema).min(1, 'At least one key benefit is required'),
})

export type BlogFormSchema = z.infer<typeof blogSchema>

export const blogDefaultValues: BlogFormSchema = {
  title: '',
  category: '',
  username: 'Admin User',
  date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
  readTime: '5 min',
  short_desc: '',
  intro: '',
  sections: [],
  keyBenefits: [],
}
