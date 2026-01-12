import { Star, Send, AlertTriangle } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { reviewSchema, type ReviewSchema } from '@/types/schemas';

interface ReviewFormProps {
  onSubmit: (data: ReviewSchema) => void;
  isSubmitting: boolean;
  submitError: string | null;
}

export const ReviewForm = ({ onSubmit, isSubmitting, submitError }: ReviewFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<ReviewSchema>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      content: '',
    },
  });

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Write a Review</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label className="block text-xs font-bold text-gray-500 uppercase mb-2">Rating</Label>
          <Controller
            name="rating"
            control={control}
            render={({ field }) => (
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => field.onChange(star)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star size={24} className={star <= field.value ? "text-amber-400 fill-amber-400" : "text-gray-300 dark:text-gray-600"} />
                  </button>
                ))}
              </div>
            )}
          />
          {errors.rating && <p className="text-red-500 text-xs mt-1">{errors.rating.message}</p>}
        </div>
        <div>
          <Label className="block text-xs font-bold text-gray-500 uppercase mb-2">Your Review</Label>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <Textarea
                {...field}
                rows={3}
                placeholder="Tell us what you think..."
                className="bg-gray-50 dark:bg-slate-900"
              />
            )}
          />
          {errors.content && <p className="text-red-500 text-xs mt-1">{errors.content.message}</p>}
        </div>
        {submitError && (
          <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
            <p className="text-sm text-red-600 dark:text-red-400 flex items-center gap-2">
              <AlertTriangle size={16} />
              {submitError}
            </p>
          </div>
        )}
        <div className="flex justify-end">
          <Button
            type="submit"
            icon={Send}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </Button>
        </div>
      </form>
    </div>
  );
};
