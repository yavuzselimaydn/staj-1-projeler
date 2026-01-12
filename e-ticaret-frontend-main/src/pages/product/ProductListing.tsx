import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { DEFAULT_PRICE_RANGE } from '@/constants/products';
import { fetchProducts, fetchCategories, fetchTechnologies, fetchAllTechnologies } from '@/services/products';
import { QUERY_KEYS } from '@/constants/queryKeys';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductFilters } from '@/components/product/ProductFilters';
import { ProductGrid } from '@/components/product/ProductGrid';
import { getIcon } from '@/lib/icons';
import { Layers } from 'lucide-react';

const ProductListing = () => {
  const [platformFilter, setPlatformFilter] = useState('All');
  const [techFilters, setTechFilters] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([...DEFAULT_PRICE_RANGE]);
  const [sortBy, setSortBy] = useState('Newest First');
  const [isTechStackOpen, setIsTechStackOpen] = useState(false);

  // Applied filters state (actual filtering happens here)
  const [appliedFilters, setAppliedFilters] = useState({
    platform: 'All',
    tech: [] as string[],
    price: [...DEFAULT_PRICE_RANGE] as [number, number]
  });

  const { data: products = [], isLoading: isProductsLoading, isError: isProductsError } = useQuery({
    queryKey: QUERY_KEYS.products,
    queryFn: fetchProducts,
  });

  const { data: categoriesData = [] } = useQuery({
    queryKey: QUERY_KEYS.categories,
    queryFn: fetchCategories,
  });

  // Find selected category ID
  const selectedCategory = categoriesData.find(c => c.name === platformFilter);

  const { data: technologiesData = [] } = useQuery({
    queryKey: platformFilter === 'All' ? QUERY_KEYS.allTechnologies : QUERY_KEYS.technologies(selectedCategory?.id),
    queryFn: () => platformFilter === 'All' ? fetchAllTechnologies() : fetchTechnologies(selectedCategory!.id),
    enabled: platformFilter === 'All' || !!selectedCategory,
  });

  // Prepare categories for filter UI
  const categories = useMemo(() => {
    const allCategory = { name: 'All', icon: Layers, id: -1 };
    const mappedCategories = categoriesData.map(c => ({
      name: c.name,
      icon: getIcon(c.icon),
      id: c.id
    }));
    return [allCategory, ...mappedCategories];
  }, [categoriesData]);

  // Prepare technologies for filter UI
  const displayedTechFilters = useMemo(() => {
    return technologiesData.map(t => ({
      name: t.name,
      icon: getIcon(t.icon),
      id: t.id
    }));
  }, [technologiesData]);
  
  // Filter logic using appliedFilters
  const filteredProducts = products.filter(p => {
    const matchPlatform = appliedFilters.platform === 'All' || p.category.includes(appliedFilters.platform.split(' ')[0]);
    const matchTech = appliedFilters.tech.length === 0 || p.tech.some(t => {
      const techName = typeof t === 'string' ? t : t.name;
      return appliedFilters.tech.includes(techName);
    });
    const matchPrice = p.price >= appliedFilters.price[0] && p.price <= appliedFilters.price[1];
    return matchPlatform && matchTech && matchPrice;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'Price: Low to High') return a.price - b.price;
    if (sortBy === 'Price: High to Low') return b.price - a.price;
    if (sortBy === 'Most Popular') return (b.reviews ?? 0) - (a.reviews ?? 0);
    if (sortBy === 'Top Rated') return (b.rating ?? 0) - (a.rating ?? 0);
    return (b.id ?? 0) - (a.id ?? 0);
  });

  const toggleTechFilter = (tech: string) => {
    if (techFilters.includes(tech)) {
      setTechFilters(techFilters.filter(t => t !== tech));
    } else {
      setTechFilters([...techFilters, tech]);
    }
  };

  const applyFilters = () => {
    setAppliedFilters({
      platform: platformFilter,
      tech: techFilters,
      price: priceRange
    });
  };

  const resetFilters = () => {
    setPlatformFilter('All');
    setTechFilters([]);
    setPriceRange([...DEFAULT_PRICE_RANGE]);
    setAppliedFilters({
      platform: 'All',
      tech: [],
      price: [...DEFAULT_PRICE_RANGE]
    });
  };

  if (isProductsLoading) {
    return (
      <div className="container mx-auto px-4 py-12 min-h-screen bg-white dark:bg-[#0F172A]">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-72 shrink-0 h-fit space-y-4">
            <div className="flex items-center justify-between">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-4 w-12" />
            </div>
            <Skeleton className="h-40 w-full rounded-2xl" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>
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
        </div>
      </div>
    );
  }

  if (isProductsError) {
    return <div className="container mx-auto px-4 py-12 min-h-screen text-red-500">Ürünler yüklenemedi.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen bg-white dark:bg-[#0F172A]">
      <div className="flex flex-col lg:flex-row gap-8">
        <ProductFilters 
          platformFilter={platformFilter}
          setPlatformFilter={setPlatformFilter}
          techFilters={techFilters}
          toggleTechFilter={toggleTechFilter}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          applyFilters={applyFilters}
          resetFilters={resetFilters}
          isTechStackOpen={isTechStackOpen}
          setIsTechStackOpen={setIsTechStackOpen}
          displayedTechFilters={displayedTechFilters}
          categories={categories}
        />

        <ProductGrid 
          products={sortedProducts}
          isLoading={isProductsLoading}
          sortBy={sortBy}
          setSortBy={setSortBy}
          platformFilter={platformFilter}
          resetFilters={resetFilters}
        />
      </div>
    </div>
  );
};

export default ProductListing;
