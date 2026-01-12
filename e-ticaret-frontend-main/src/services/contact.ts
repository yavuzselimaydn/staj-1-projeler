import type { ApiResponse } from '@/types';
import type { ContactSchema } from '@/types/schemas';
import { apiClient } from './api';

interface ContactResponse {
  message?: string;
}

export const submitContactForm = async (payload: ContactSchema) => {
  const { data } = await apiClient.post<ApiResponse<ContactResponse>>('/api/contact', payload);
  return data.data ?? data;
};
