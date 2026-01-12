import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Slider } from '@/components/ui/slider';

interface FilterItem {
  name: string;
  icon: any;
  id?: number;
}

interface ProductFiltersProps {
  platformFilter: string;
  setPlatformFilter: (value: string) => void;
  techFilters: string[];
  toggleTechFilter: (tech: string) => void;
  priceRange: [number, number];
  setPriceRange: (value: [number, number]) => void;
  applyFilters: () => void;
  resetFilters: () => void;
  isTechStackOpen: boolean;
  setIsTechStackOpen: (value: boolean) => void;
  displayedTechFilters: FilterItem[];
  categories: FilterItem[];
}

export const ProductFilters = ({
  platformFilter,
  setPlatformFilter,
  techFilters,
  toggleTechFilter,
  priceRange,
  setPriceRange,
  applyFilters,
  resetFilters,
  isTechStackOpen,
  setIsTechStackOpen,
  displayedTechFilters,
  categories
}: ProductFiltersProps) => {
  return (
    <div className="w-full lg:w-72 shrink-0 h-fit space-y-8">

      {/* Header / Reset */}
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <SlidersHorizontal size={18} /> Filters
        </h3>
        <button
          onClick={resetFilters}
          className="text-xs text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
        >
          Reset All
        </button>
      </div>

      {/* 1. Platform Filter */}
      <div>
        <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Platform</h4>
        <div className="space-y-2">
          {categories.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setPlatformFilter(item.name);
                if (item.name !== 'All') {
                  setIsTechStackOpen(true);
                }
              }}
              className={`w-full flex items-center justify-between p-3 rounded-xl text-sm font-medium transition-all duration-200 border ${platformFilter === item.name
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/30'
                : 'bg-white dark:bg-slate-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-gray-50 dark:hover:bg-slate-700'
                }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} className={platformFilter === item.name ? 'text-white' : 'text-gray-400'} />
                <span>{item.name}</span>
              </div>
              {platformFilter === item.name && (
                <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Tech Stack Filter */}
      <div >
        <button 
          onClick={() => setIsTechStackOpen(!isTechStackOpen)}
          className="flex items-center justify-between w-full mb-4 group"
        >
          <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">Tech Stack</h4>
          <ChevronDown size={16} className={`text-gray-400 transition-transform duration-200 ${isTechStackOpen ? 'rotate-180' : ''}`} />
        </button>
        
        {isTechStackOpen && (
          <div className="flex flex-wrap gap-2 animate-in slide-in-from-top-2 duration-200">
            {displayedTechFilters.map((tech) => {
              const isActive = techFilters.includes(tech.name);
              return (
                <button
                  key={tech.name}
                  onClick={() => toggleTechFilter(tech.name)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium border transition-all duration-200 ${isActive
                    ? 'bg-indigo-50 dark:bg-indigo-900/30 border-indigo-500 text-indigo-600 dark:text-indigo-300'
                    : 'bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-400 hover:border-gray-300 dark:hover:border-slate-600'
                    }`}
                >
                  <tech.icon size={14} />
                  {tech.name}
                  {isActive && <X size={12} className="ml-1" />}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* 3. Price Range */}
      <div>
        <h4 className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">
          Price Range: ${priceRange[0]} - ${priceRange[1]}
        </h4>
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-gray-200 dark:border-slate-700">
          <Slider
            value={priceRange}
            min={0}
            max={1000}
            step={10}
            onValueChange={(value) => {
              const [min, max] = value.length === 2 ? value : [value[0] ?? 0, priceRange[1]];
              const clampedMin = Math.max(0, Math.min(1000, min));
              const clampedMax = Math.max(clampedMin, Math.min(1000, max));
              setPriceRange([clampedMin, clampedMax]);
            }}
          />
          <div className="flex justify-between text-xs font-medium text-gray-600 dark:text-gray-400 mt-2">
            <span>$0</span>
            <span>$1000+</span>
          </div>
        </div>
      </div>

      {/* Apply Button */}
      <Button 
        className="w-full py-3 text-base font-bold shadow-l shadow-indigo-500/20" 
        onClick={applyFilters}
      >
        Apply Filters
      </Button>

    </div>
  );
};
