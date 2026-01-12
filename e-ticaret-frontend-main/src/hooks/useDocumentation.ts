import { type UseQueryOptions, useQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/constants/queryKeys';
import type { DocProductDocumentation, DocumentationProductSummary } from '@/types';
import { fetchDocumentationProducts, fetchProductDocumentation } from '@/services/documentation';

type DocumentationQueryKey = ReturnType<typeof QUERY_KEYS.documentation>;

type ProductDocQueryOptions = Omit<
  UseQueryOptions<DocProductDocumentation, unknown, DocProductDocumentation, DocumentationQueryKey>,
  'queryKey' | 'queryFn' | 'enabled'
> & {
  onSuccess?: (data: DocProductDocumentation) => void;
};

export const useDocumentationProducts = () =>
  useQuery<DocumentationProductSummary[]>({
    queryKey: QUERY_KEYS.documentationProducts,
    queryFn: fetchDocumentationProducts,
  });

export const useProductDocumentation = (productId?: string | number, options?: ProductDocQueryOptions) =>
  useQuery<DocProductDocumentation, unknown, DocProductDocumentation, DocumentationQueryKey>({
    queryKey: QUERY_KEYS.documentation(productId),
    queryFn: async () => {
      if (!productId) {
        throw new Error('Missing product id');
      }
      return fetchProductDocumentation(productId);
    },
    enabled: Boolean(productId),
    retry: false,
    ...options,
  });
