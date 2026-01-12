import { apiClient } from './api';
import type { Review } from '@/types';

interface ApiResponse<T> {
  data: T;
  timestamp: string;
  success: boolean;
}

export const fetchReviewsByProductId = async (productId: number): Promise<Review[]> => {
  const { data } = await apiClient.get<ApiResponse<Review[]>>(`/api/products/${productId}/reviews`);
  return data.data;
};

export const createReview = async (productId: number, reviewData: { rating: number; content: string }): Promise<Review> => {
  const { data } = await apiClient.post<ApiResponse<Review>>(`/api/products/${productId}/reviews`, reviewData);
  return data.data;
};

export const updateReview = async (reviewId: number, reviewData: { rating: number; content: string }): Promise<Review> => {
  const { data } = await apiClient.put<ApiResponse<Review>>(`/api/reviews/${reviewId}`, reviewData);
  return data.data;
};

export const deleteReview = async (reviewId: number): Promise<void> => {
  await apiClient.delete(`/api/reviews/${reviewId}`);
};
