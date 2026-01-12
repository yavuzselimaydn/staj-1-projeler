import { z } from 'zod';

export const reviewSchema = z.object({
  rating: z.number().min(1, { message: 'Please select a rating' }).max(5),
  content: z.string().min(10, { message: 'Review must be at least 10 characters' }),
});

export type ReviewSchema = z.infer<typeof reviewSchema>;
