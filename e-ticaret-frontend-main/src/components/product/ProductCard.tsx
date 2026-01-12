import { useNavigate } from 'react-router-dom';
import { Star, ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { ROUTE_PATHS } from '@/constants/routes';
import { getIcon } from '@/lib/icons';
import type { ProductListing } from '@/types';

interface ProductCardProps {
  product: ProductListing;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(ROUTE_PATHS.productDetail(product.id))}
      className="group bg-white dark:bg-slate-800 rounded-2xl border border-gray-200 dark:border-slate-700 overflow-hidden hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      {/* Card Image Area */}
      <div className="h-56 relative p-6 flex items-center justify-center overflow-hidden bg-gray-100 dark:bg-slate-800">
        <img 
          src={product.image} 
          alt={product.title} 
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent z-0"></div>

        {/* Discount Badge */}
        {(product.discount_price || product.discount_price === 0) && product.discount_price !== "" && (
          <div className="absolute top-4 right-4 bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-lg shadow-rose-500/20 z-20">
            SAVE {Math.round(((product.price - Number(product.discount_price)) / product.price) * 100)}%
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <Badge variant="secondary" className="group-hover:bg-indigo-50 group-hover:text-indigo-600 dark:group-hover:bg-indigo-900/30 dark:group-hover:text-indigo-300 transition-colors">{product.category}</Badge>
          <div className="flex items-center text-amber-400 text-xs font-bold bg-amber-50 dark:bg-amber-900/20 px-2 py-1 rounded-full">
            <Star size={12} fill="currentColor" className="mr-1" />
            {product.rating}
          </div>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">{product.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 flex-1 leading-relaxed">{product.description}</p>

        <div className="flex flex-wrap items-center gap-2 mb-6">
          {product.tech.slice(0, 3).map((t, index) => {
            const techName = typeof t === 'string' ? t : t.name;
            const techIconName = typeof t === 'string' ? null : t.icon;
            const IconComponent = techIconName ? getIcon(techIconName) : null;
            
            return (
              <div key={`${techName}-${index}`} className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-gray-50 dark:bg-slate-700/50 border border-gray-100 dark:border-slate-700 text-[10px] font-medium text-gray-600 dark:text-gray-300">
                {IconComponent ? (
                  <IconComponent size={12} className="text-indigo-500" />
                ) : (
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                )}
                {techName}
              </div>
            );
          })}
          {product.tech.length > 3 && <span className="text-xs text-gray-400">+{product.tech.length - 3}</span>}
        </div>

        <div className="flex items-center justify-between pt-5 mt-auto border-t border-dashed border-gray-200 dark:border-slate-700">
          <div>
            {(product.discount_price || product.discount_price === 0) && product.discount_price !== "" ? (
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                  <span className="line-through decoration-red-500/50 decoration-2">${product.price}</span>
                  <span className="text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded text-[10px] font-bold">
                    -{Math.round(((product.price - Number(product.discount_price)) / product.price) * 100)}%
                  </span>
                </div>
                <div className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                  ${product.discount_price}
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Price</span>
                <div className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                  ${product.price}
                </div>
              </div>
            )}
          </div>
          
          <button className="w-12 h-12 rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-500/30 flex items-center justify-center hover:bg-indigo-700 hover:scale-110 active:scale-95 transition-all duration-300 group/icon">
            <ArrowRight size={20} className="transition-transform duration-300 group-hover/icon:-rotate-45" />
          </button>
        </div>
      </div>
    </div>
  );
};
