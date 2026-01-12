import type { ApiResponse, DocProductDocumentation, DocumentationProductSummary } from '@/types';
import { apiClient } from './api';

export const fetchDocumentationProducts = async (): Promise<DocumentationProductSummary[]> => {
  const { data } = await apiClient.get<ApiResponse<DocumentationProductSummary[]>>('/api/documentation/products');

  if (data.success && Array.isArray(data.data)) {
    return data.data;
  }

  return [];
};

export const fetchProductDocumentation = async (
  productId: string | number
): Promise<DocProductDocumentation> => {
  const { data } = await apiClient.get<ApiResponse<DocProductDocumentation & { productName?: string }>>(
    `/api/products/${productId}/documentation`
  );

  if (!data.success || !data.data) {
    throw new Error('Failed to fetch documentation');
  }

  const doc = data.data;
  return {
    ...doc,
    name: doc.name ?? doc.productName ?? 'Documentation',
  };
};
