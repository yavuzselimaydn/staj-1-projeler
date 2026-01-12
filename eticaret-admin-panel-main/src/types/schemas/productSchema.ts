import { z } from 'zod'
import type { CategoryKey } from '../admin'

export const productSchema = z.object({
  id: z.number().optional(),
  title: z.string().min(1, 'Başlık zorunludur'),
  category: z.string().min(1, 'Kategori seçilmelidir'),
  categoryId: z.number().optional(),
  price: z.coerce.number().min(0.01, 'Fiyat zorunludur'),
  discount_price: z.union([z.null(), z.literal(''), z.coerce.number().min(0)]).optional(),
  version: z.string().min(1, 'Versiyon zorunludur'),
  short_description: z.string().min(1, 'Kısa açıklama zorunludur'),
  images: z.array(z.string()).optional(),
  files: z.any().optional(),
  tech: z.array(z.string()).optional(),
  techIds: z.array(z.number()).min(1, 'En az bir teknoloji seçmelisiniz'),
  tech_details: z.object({
    file_tree: z.string().min(1, 'Dosya ağacı zorunludur'),
    requirements: z
      .array(
        z.object({
          label: z.string().min(1, 'Gereksinim adı zorunludur'),
          value: z.string().min(1, 'Gereksinim değeri zorunludur'),
        }),
      )
      .min(1, 'En az 1 gereksinim girilmelidir'),
    dependencies: z
      .array(
        z.object({
          name: z.string().min(1, 'Bağımlılık adı zorunludur'),
          version: z.string().min(1, 'Versiyon zorunludur'),
          desc: z.string().min(1, 'Açıklama zorunludur'),
        }),
      )
      .min(1, 'En az 1 bağımlılık girilmelidir'),
  }),
  features_list: z
    .array(
      z.object({
        title: z.string().min(1, 'Özellik başlığı zorunludur'),
        description: z.string().min(1, 'Özellik açıklaması zorunludur'),
        icon: z.string().min(1, 'İkon zorunludur'),
      }),
    )
    .min(1, 'En az 1 özellik girilmelidir'),
  editor_content: z.object({
    heading: z.string().min(1, 'Detay başlığı zorunludur'),
    content: z.string().min(1, 'Detay içerik zorunludur'),
    highlights: z.array(z.string().min(1, 'Madde boş olamaz')).min(1, 'En az 1 öne çıkan madde girilmelidir'),
    callout: z.object({
      title: z.string().min(1, 'Callout başlığı zorunludur'),
      content: z.string().min(1, 'Callout içeriği zorunludur'),
      color: z.string().min(1, 'Renk seçilmelidir'),
      icon: z.string().optional(),
    }),
  }),
  thumbnailIndex: z.number().min(0),
}).superRefine((data, ctx) => {
  const hasImages = data.images && data.images.length > 0
  const hasFiles = data.files && data.files.length > 0

  if (!hasImages && !hasFiles) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'En az bir görsel yüklemelisiniz',
      path: ['images'],
    })
  }
})

export type ProductFormSchema = z.infer<typeof productSchema>

export const productDefaultValues: ProductFormSchema = {
  title: '',
  category: 'WEB_TEMPLATE' as CategoryKey,
  price: 0,
  discount_price: null,
  version: '',
  short_description: '',
  images: [],
  files: [],
  tech: [],
  techIds: [],
  tech_details: {
    file_tree: '/src\n  ├── components/\n  ├── pages/',
    requirements: [],
    dependencies: [],
  },
  features_list: [],
  editor_content: {
    heading: '',
    content: '',
    highlights: [],
    callout: { title: '', content: '', color: 'indigo' },
  },
  thumbnailIndex: 0,
}
