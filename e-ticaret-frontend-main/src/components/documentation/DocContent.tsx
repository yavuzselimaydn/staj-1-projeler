import { Clock, ChevronRight } from 'lucide-react';
import { DocBlock } from './DocBlock';
import type { DocPageContent } from '@/types';

interface DocContentProps {
  content?: DocPageContent;
  isLoading: boolean;
  activeProductType?: string;
}

export const DocContent = ({ content, isLoading, activeProductType }: DocContentProps) => {
  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto animate-pulse">
        <div className="h-8 w-3/4 bg-gray-200 dark:bg-slate-800 rounded-lg mb-4"></div>
        <div className="h-4 w-1/2 bg-gray-200 dark:bg-slate-800 rounded mb-12"></div>
        <div className="space-y-4">
          <div className="h-4 w-full bg-gray-200 dark:bg-slate-800 rounded"></div>
          <div className="h-4 w-full bg-gray-200 dark:bg-slate-800 rounded"></div>
          <div className="h-4 w-2/3 bg-gray-200 dark:bg-slate-800 rounded"></div>
        </div>
      </div>
    );
  }

  if (!content) return null;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-8 font-medium">
        <span className="hover:text-indigo-500 transition-colors cursor-pointer">Docs</span>
        <ChevronRight size={14} className="text-gray-300 dark:text-slate-700" />
        <span className="hover:text-indigo-500 transition-colors cursor-pointer">{activeProductType}</span>
        <ChevronRight size={14} className="text-gray-300 dark:text-slate-700" />
        <span className="text-indigo-600 dark:text-indigo-400">{content.title}</span>
      </div>

      {/* Header */}
      <div className="mb-12 border-gray-100 dark:border-slate-800">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
          {content.title}
        </h1>
        <p className="text-xl text-gray-500 dark:text-slate-400 leading-relaxed font-light">
          {content.description}
        </p>
      </div>

      {/* Content Blocks */}
      <div id="doc-content-area" className="prose prose-slate dark:prose-invert max-w-none">
        {content.blocks.map((block, index) => (
          <DocBlock key={index} block={block} />
        ))}
      </div>
    </div>
  );
};
