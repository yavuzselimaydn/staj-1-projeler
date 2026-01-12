import { z } from 'zod'

export const messageReplySchema = z.object({
  reply: z.string().min(1, 'Mesaj boş olamaz'),
})

export type MessageReplyForm = z.infer<typeof messageReplySchema>
