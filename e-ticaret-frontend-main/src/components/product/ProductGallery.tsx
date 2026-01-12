import React, { useState, useRef } from 'react';
import { Maximize2, Globe, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

interface ProductGalleryProps {
  images: string[];
  title: string;
}

export const ProductGallery = ({ images, title }: ProductGalleryProps) => {
  const [activeImage, setActiveImage] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollContainerRef.current?.offsetLeft || 0));
    setScrollLeft(scrollContainerRef.current?.scrollLeft || 0);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollContainerRef.current?.offsetLeft || 0);
    const walk = (x - startX) * 2;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (images) {
      setActiveImage((prev) => (prev + 1) % images.length);
    }
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (images) {
      setActiveImage((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="space-y-4 mb-12">
      <div
        className="w-full aspect-video rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-500 overflow-hidden relative group bg-gray-100 dark:bg-slate-800 cursor-zoom-in"
        onClick={() => setIsModalOpen(true)}
      >
        {images && images.length > 0 ? (
          <>
            <img
              src={images[activeImage]}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
              <Maximize2 className="text-white w-12 h-12 drop-shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300" />
            </div>
            
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white dark:hover:bg-black/70 hover:scale-110 z-10"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-800 dark:text-white" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-white dark:hover:bg-black/70 hover:scale-110 z-10"
                >
                  <ChevronRight className="w-6 h-6 text-gray-800 dark:text-white" />
                </button>
              </>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400">
            <Globe size={48} className="mb-2 opacity-50" />
            <span>No Image Available</span>
          </div>
        )}
      </div>

      {images && images.length > 1 && (
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto pb-2 pt-2 px-2 w-full scrollbar-hide cursor-grab active:cursor-grabbing select-none"
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
        >
          {images.map((img, idx) => (
            <div
              key={idx}
              onClick={() => !isDragging && setActiveImage(idx)}
              className={`relative w-24 h-24 rounded-xl shrink-0 flex-none overflow-hidden transition-all duration-300 cursor-pointer ${activeImage === idx ? 'ring-4 ring-indigo-500 scale-105 shadow-lg' : 'opacity-60 hover:opacity-100 hover:scale-105'}`}
            >
              <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover pointer-events-none" />
            </div>
          ))}
        </div>
      )}

      {/* Full Screen Image Modal */}
      {isModalOpen && images && images.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2 bg-white/10 rounded-full hover:bg-white/20 z-50"
            onClick={(e) => {
              e.stopPropagation();
              setIsModalOpen(false);
            }}
          >
            <X size={32} />
          </button>

          {images.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-all p-3 bg-white/10 rounded-full hover:bg-white/20 hover:scale-110 z-50"
              >
                <ChevronLeft size={40} />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-all p-3 bg-white/10 rounded-full hover:bg-white/20 hover:scale-110 z-50"
              >
                <ChevronRight size={40} />
              </button>
            </>
          )}

          <div onClick={(e) => e.stopPropagation()} className="cursor-grab active:cursor-grabbing">
            <TransformWrapper initialScale={1} minScale={0.5} maxScale={4}>
              <TransformComponent>
                <img
                  src={images[activeImage]}
                  alt={title}
                  className="max-w-full max-h-[95vh] object-contain rounded-lg shadow-2xl animate-in zoom-in-95 duration-300 select-none"
                />
              </TransformComponent>
            </TransformWrapper>
          </div>
        </div>
      )}
    </div>
  );
};
