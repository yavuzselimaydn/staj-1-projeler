import type { ProductDetail, ProductListing } from '@/types';
import { apiClient } from './api';

interface ApiResponse<T> {
  data: T;
  timestamp: string;
  success: boolean;
}

export interface Category {
  id: number;
  name: string;
  icon: string;
}

export interface Technology {
  id: number;
  name: string;
  icon: string;
}

export const fetchProducts = async (): Promise<ProductListing[]> => {
  const { data } = await apiClient.get<ApiResponse<ProductListing[]>>('/api/products');
  return data.data;
};

export const fetchProductById = async (id: number): Promise<ProductDetail> => {
  const { data } = await apiClient.get<ApiResponse<ProductDetail>>(`/api/products/${id}`);
  return data.data;
};

export const fetchCategories = async (): Promise<Category[]> => {
  const { data } = await apiClient.get<ApiResponse<Category[]>>('/api/categories');
  return data.data;
};

export const fetchTechnologies = async (categoryId: number): Promise<Technology[]> => {
  const { data } = await apiClient.get<ApiResponse<Technology[]>>(`/api/categories/${categoryId}/technologies`);
  return data.data;
};

export const fetchAllTechnologies = async (): Promise<Technology[]> => {
  const { data } = await apiClient.get<ApiResponse<Technology[]>>('/api/technologies');
  return data.data;
};
