import { useState } from 'react';
import { Star, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/skeleton';
import { formatRelativeTime } from '@/utils/date';
import type { Review, User } from '@/types';

interface ReviewListProps {
  reviews: Review[];
  isLoading: boolean;
  isAuthenticated: boolean;
  user: User | null;
  onEdit: (id: number, data: { rating: number; content: string }) => void;
  onDelete: (id: number) => void;
}

export const ReviewList = ({ 
  reviews, 
  isLoading, 
  isAuthenticated, 
  user, 
  onEdit, 
  onDelete 
}: ReviewListProps) => {
  const [editingReviewId, setEditingReviewId] = useState<number | null>(null);
  const [editRating, setEditRating] = useState(0);
  const [editText, setEditText] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState<number | null>(null);

  const handleEditClick = (review: Review) => {
    setEditingReviewId(review.id);
    setEditRating(review.rating);
    setEditText(review.content);
  };

  const handleCancelEdit = () => {
    setEditingReviewId(null);
    setEditRating(0);
    setEditText('');
  };

  const handleSaveEdit = (id: number) => {
    if (editRating === 0 || !editText.trim()) return;
    onEdit(id, { rating: editRating, content: editText });
    setEditingReviewId(null);
  };

  const handleDeleteClick = (id: number) => {
    setReviewToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (reviewToDelete) {
      onDelete(reviewToDelete);
      setDeleteModalOpen(false);
      setReviewToDelete(null);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center text-gray-500 dark:text-gray-400 py-8">
        No reviews yet. Be the first to review!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div key={review.id} className="border-b border-gray-100 dark:border-slate-800 pb-6 last:border-0">
          {editingReviewId === review.id ? (
            <div className="space-y-4 bg-gray-50 dark:bg-slate-900 p-4 rounded-xl">
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map(star => (
                  <button key={star} onClick={() => setEditRating(star)} className="transition-transform hover:scale-110">
                    <Star size={20} className={star <= editRating ? "text-amber-400 fill-amber-400" : "text-gray-300 dark:text-gray-600"} />
                  </button>
                ))}
              </div>
              <textarea
                rows={3}
                className="w-full p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              ></textarea>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={handleCancelEdit} className="text-gray-500">Cancel</Button>
                <Button onClick={() => handleSaveEdit(review.id)}>Save</Button>
              </div>
            </div>
          ) : (
            <>
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg">
                    {review.username.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm">{review.username}</h4>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{formatRelativeTime(review.created_at)}</span>
                  {isAuthenticated && user?.username === review.username && (
                    <div className="flex gap-1 ml-2">
                      <button
                        onClick={() => handleEditClick(review)}
                        className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                        title="Edit Review"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(review.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                        title="Delete Review"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex text-amber-400 mb-2 w-24">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    fill={i < review.rating ? "currentColor" : "none"}
                    className={i < review.rating ? "text-amber-400" : "text-gray-300 dark:text-gray-600"}
                  />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {review.content}
              </p>
            </>
          )}
        </div>
      ))}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div
            className="bg-white dark:bg-slate-900 rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gray-100 dark:border-slate-800 transform transition-all scale-100 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-2">
                <AlertTriangle className="text-red-500 dark:text-red-400" size={32} />
              </div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Delete Review?</h3>

              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                Are you sure you want to delete this review? This action cannot be undone and will remove your feedback permanently.
              </p>

              <div className="flex gap-3 w-full pt-4">
                <Button
                  variant="ghost"
                  onClick={() => setDeleteModalOpen(false)}
                  className="flex-1 h-12 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </Button>
                <Button
                  onClick={confirmDelete}
                  className="flex-1 h-12 rounded-xl bg-red-500 hover:bg-red-600 text-white border-0 shadow-lg shadow-red-500/30"
                >
                  Delete Review
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
