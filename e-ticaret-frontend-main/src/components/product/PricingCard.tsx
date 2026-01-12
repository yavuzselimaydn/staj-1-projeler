import { ShoppingCart, Zap, Download, RefreshCw, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { ProductDetail } from '@/types';

interface PricingCardProps {
  product: ProductDetail;
  onAddToCart: () => void;
  onReadDocs: () => void;
}

export const PricingCard = ({ product, onAddToCart, onReadDocs }: PricingCardProps) => {
  return (
    <div className="sticky top-24">
      <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl p-8 shadow-2xl transition-all duration-300">

        {/* --- HEADER & PRICING SECTION --- */}
        <div className="mb-8 pb-8 border-b border-gray-100 dark:border-slate-700">

          {/* Başlık */}
          <div className="flex justify-between items-start mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white leading-tight">
              {product.title}
            </h1>
          </div>

          {/* Fiyatlama Bloğu - Modern & Agresif */}
          <div className="flex flex-col items-start">

            {product.discount_price ? (
              <>
                {/* 1. İndirim Rozeti ve Aciliyet Metni */}
                <div className="flex items-center gap-3 mb-3 animate-pulse-slow">
                  <span className="bg-rose-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg shadow-rose-500/30 transform -rotate-2">
                    Save {Math.round(((product.price - Number(product.discount_price)) / product.price) * 100)}%
                  </span>
                  <span className="text-[10px] font-bold text-rose-500 uppercase tracking-widest">
                    Limited Time Offer
                  </span>
                </div>

                {/* 2. Devasa Fiyat ve Eski Fiyat */}
                <div className="flex items-baseline gap-3">
                  <span className="text-6xl font-black text-gray-900 dark:text-white tracking-tighter">
                    ${product.discount_price}
                  </span>
                  <div className="flex flex-col justify-end pb-2">
                    <span className="text-lg text-gray-400 font-medium line-through decoration-2 decoration-gray-300 dark:decoration-gray-600">
                      ${product.price}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              // İndirim Yoksa Normal Gösterim
              <span className="text-5xl font-black text-gray-900 dark:text-white tracking-tighter">
                ${product.price}
              </span>
            )}

            {/* Alt Bilgi */}
            <p className="text-gray-500 dark:text-gray-400 text-xs font-bold uppercase tracking-wide mt-2">
              One-time payment • Lifetime access
            </p>
          </div>

          {/* --- PREMIUM SHORT DESCRIPTION BOX --- */}
          <div className="mt-8 p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800/50 relative overflow-hidden group">
            {/* Arka plan dekoratif ikon */}
            <div className="absolute -right-6 -top-6 text-indigo-200 dark:text-indigo-600/20 rotate-12 transition-transform group-hover:rotate-45 duration-700">
              <Zap size={80} fill="currentColor" />
            </div>

            <p className="relative text-sm text-indigo-900 dark:text-indigo-100 leading-relaxed font-medium z-10">
              {product.short_description}
            </p>
          </div>

        </div>

        {/* --- FEATURES LIST --- */}
        <div className="mb-8 space-y-5">
          <div className="flex items-start gap-4 group">
            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-indigo-600 dark:text-indigo-400 shrink-0 group-hover:scale-110 transition-transform">
              <Download size={20} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">Instant Download</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Get the source code immediately after purchase.</p>
            </div>
          </div>

          <div className="flex items-start gap-4 group">
            <div className="p-2.5 bg-purple-50 dark:bg-purple-900/20 rounded-xl text-purple-600 dark:text-purple-400 shrink-0 group-hover:scale-110 transition-transform">
              <RefreshCw size={20} />
            </div>
            <div>
              <h4 className="font-bold text-gray-900 dark:text-white text-sm">Free Updates</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Includes all future versions and bug fixes.</p>
            </div>
          </div>
        </div>

        {/* --- ACTION BUTTON --- */}
        <div className="flex flex-col gap-4">
          <Button
            className="w-full py-4 text-lg font-bold shadow-l shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-1 transition-all duration-300"
            onClick={onAddToCart}
            icon={ShoppingCart}
          >
            Add to Cart
          </Button>
          
          <Button
            variant="outline"
            className="w-full py-3 text-base font-semibold border-2 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 hover:border-indigo-500 transition-all duration-300"
            onClick={onReadDocs}
            icon={BookOpen}
          >
            Read Documentation
          </Button>
        </div>
      </div>
    </div>
  );
};
