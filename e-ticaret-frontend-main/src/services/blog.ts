import type { ApiResponse, BlogDetail, BlogListItem } from '@/types';
import { apiClient } from './api';

export const fetchBlogPosts = async (): Promise<BlogListItem[]> => {
  const { data } = await apiClient.get<ApiResponse<BlogListItem[]>>('/api/blogs');
  return data.data;
};

export const fetchBlogPostById = async (id: number): Promise<BlogDetail> => {
  const { data } = await apiClient.get<ApiResponse<BlogDetail>>(`/api/blogs/${id}`);
  return data.data;
};
