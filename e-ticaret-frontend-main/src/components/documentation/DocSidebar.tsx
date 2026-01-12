import { 
  Menu, X, Search, ChevronDown, MessageSquare, 
  Smartphone, Monitor, Server, Globe 
} from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import type { DocSection, DocumentationProductSummary as DocProduct } from '@/types';

interface DocSidebarProps {
  products: DocProduct[];
  activeProductId: string;
  onProductChange: (value: string) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  isLoading: boolean;
  filteredSections: DocSection[];
  expandedSections: Record<string, boolean>;
  toggleSection: (title: string) => void;
  activeDoc: string;
  onSetActiveDoc: (id: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}

export const DocSidebar = ({
  products,
  activeProductId,
  onProductChange,
  searchQuery,
  onSearchChange,
  isLoading,
  filteredSections,
  expandedSections,
  toggleSection,
  activeDoc,
  onSetActiveDoc,
  isMobileMenuOpen,
  setIsMobileMenuOpen
}: DocSidebarProps) => {
  
  const getProductIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'mobile app': return <Smartphone size={14} />;
      case 'web template': return <Monitor size={14} />;
      case 'backend api': return <Server size={14} />;
      default: return <Globe size={14} />;
    }
  };

  return (
    <>
      {/* Mobile Menu Toggle */}
      <div className="md:hidden absolute top-4 right-4 z-110">
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-white dark:bg-slate-800 rounded-lg shadow-lg border border-gray-200 dark:border-slate-700 text-gray-600 dark:text-gray-300"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <div className={`
        fixed inset-0 z-40 bg-white dark:bg-[#0B1120] md:static md:w-72 
        border-r border-gray-200/60 dark:border-slate-800/60 flex flex-col backdrop-blur-xl
        transition-transform duration-300 ease-in-out pt-20 md:pt-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>

        {/* Product Selector */}
        <div className="p-5 border-b border-gray-200/60 dark:border-slate-800/60">
          <label className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 block">Product Documentation</label>
          <Select
            value={activeProductId}
            onValueChange={onProductChange}
          >
            <SelectTrigger className="w-full bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white h-10 rounded-lg shadow-sm hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors focus:ring-2 focus:ring-indigo-500/20">
              <div className="flex items-center gap-2 w-full overflow-hidden">
                {activeProductId && products.find(p => p.id.toString() === activeProductId) && (
                  <div className="shrink-0 p-1 rounded bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400">
                    {getProductIcon(products.find(p => p.id.toString() === activeProductId)?.type || '')}
                  </div>
                )}
                <span className="truncate text-left flex-1 min-w-0">
                  <SelectValue placeholder="Select product" />
                </span>
              </div>
            </SelectTrigger>
            <SelectContent className="z-120 max-w-(--radix-select-trigger-width)">
              {products.map((product) => (
                <SelectItem key={product.id} value={product.id.toString()}>
                  <span className="truncate block w-full max-w-[200px]" title={product.name}>{product.name}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Search Input */}
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
            <Input 
              placeholder="Search docs..." 
              className="pl-9 h-9 text-sm bg-gray-50 dark:bg-slate-900/50 border-gray-200 dark:border-slate-700"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="mt-4 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="text-[10px] h-5 px-2 font-mono bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 border-0">
                {products.find(p => p.id.toString() === activeProductId)?.version || 'v1.0.0'}
              </Badge>
            </div>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5 font-medium bg-emerald-50 dark:bg-emerald-900/20 px-2 py-0.5 rounded-full">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div> 
              Stable
            </span>
          </div>
        </div>

        {/* Navigation Tree */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-gray-200 dark:scrollbar-thumb-slate-700">
          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="space-y-3">
                  <Skeleton className="h-4 w-24 bg-gray-200 dark:bg-slate-800" />
                  <div className="space-y-2 pl-4 border-l border-gray-100 dark:border-slate-800 ml-1">
                    <Skeleton className="h-8 w-full rounded-lg bg-gray-50 dark:bg-slate-900/50" />
                    <Skeleton className="h-8 w-full rounded-lg bg-gray-50 dark:bg-slate-900/50" />
                    <Skeleton className="h-8 w-3/4 rounded-lg bg-gray-50 dark:bg-slate-900/50" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredSections.length === 0 && searchQuery ? (
            <div className="text-center py-8 text-gray-400 text-sm">
              No results found for "{searchQuery}"
            </div>
          ) : filteredSections.length === 0 ? (
            <div className="text-center py-8 text-gray-400 dark:text-gray-500 text-sm">
              No documentation available
            </div>
          ) : (
            filteredSections.map((section: DocSection) => (
              <div key={section.title}>
                <button
                  onClick={() => toggleSection(section.title)}
                  className="flex items-center justify-between w-full text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors group"
                >
                  {section.title}
                  <ChevronDown size={12} className={`transition-transform duration-200 opacity-0 group-hover:opacity-100 ${expandedSections[section.title] ? 'rotate-180' : ''}`} />
                </button>

                {expandedSections[section.title] && (
                  <ul className="space-y-1 relative">
                    {/* Guide line */}
                    <div className="absolute left-2 top-2 bottom-2 w-px bg-gray-100 dark:bg-slate-800"></div>
                    
                    {section.items.map((item) => (
                      <li key={item.id} className="relative">
                        <button
                          onClick={() => onSetActiveDoc(item.id)}
                          className={`w-full text-left py-2 pl-6 pr-3 text-sm rounded-lg transition-all duration-200 border border-transparent ${activeDoc === item.id
                            ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 font-medium shadow-sm border-gray-100 dark:border-slate-700'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/50 dark:hover:bg-slate-800/50'
                            }`}
                        >
                          {activeDoc === item.id && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-indigo-500 rounded-r-full"></div>
                          )}
                          {item.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))
          )}
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-200/60 dark:border-slate-800/60 bg-gray-50/50 dark:bg-slate-900/50">
          <a href="#" className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-md transition-all group">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
              <MessageSquare size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900 dark:text-white">Need Support?</p>
              <p className="text-[10px] text-gray-500 dark:text-gray-400">Contact our team</p>
            </div>
          </a>
        </div>
      </div>
    </>
  );
};
