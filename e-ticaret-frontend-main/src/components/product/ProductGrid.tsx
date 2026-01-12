import { SearchX } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductCard } from './ProductCard';
import { PRODUCT_SORT_OPTIONS } from '@/constants/products';
import type { ProductListing } from '@/types';

interface ProductGridProps {
  products: ProductListing[];
  isLoading: boolean;
  sortBy: string;
  setSortBy: (value: string) => void;
  platformFilter: string;
  resetFilters: () => void;
}

export const ProductGrid = ({
  products,
  isLoading,
  sortBy,
  setSortBy,
  platformFilter,
  resetFilters
}: ProductGridProps) => {
  if (isLoading) {
    return (
      <div className="flex-1">
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 p-4">
              <Skeleton className="h-48 w-full rounded-xl" />
              <div className="mt-4 space-y-3">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-20" />
                </div>
                <Skeleton className="h-10 w-full rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-gray-100 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {products.length > 0 ? products.length : 'No'} Solutions Found
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Showing results for <span className="font-medium text-gray-900 dark:text-white">{platformFilter}</span></p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500 hidden sm:inline">Sort by:</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-48 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {PRODUCT_SORT_OPTIONS.map(option => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-500">
          <div className="w-24 h-24 bg-gray-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
            <SearchX size={48} className="text-gray-300 dark:text-slate-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">No matches found</h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-8 leading-relaxed">
            We couldn't find any products matching your current filters. Try adjusting your search criteria or clear some filters to see more results.
          </p>
          <Button variant="outline" onClick={resetFilters} className="border-dashed border-2 hover:border-solid hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400">
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  );
};
