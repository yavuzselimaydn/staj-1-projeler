import type { DocContentBlock, DocPageContent as DocPage } from '@/types';

interface DocTableOfContentsProps {
  currentPageContent?: DocPage;
  activeHeading: string;
  scrollToSection: (id: string) => void;
}

export const DocTableOfContents = ({
  currentPageContent,
  activeHeading,
  scrollToSection
}: DocTableOfContentsProps) => {
  return (
    <div className="hidden xl:block w-72 p-8 border-l border-gray-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
      <h5 className="text-xs font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-6 flex items-center gap-2">
        <div className="w-1 h-4 bg-indigo-500 rounded-full"></div>
        On This Page
      </h5>
      <ul className="space-y-4 text-sm relative">
        {/* Vertical line for timeline effect */}
        <div className="absolute left-0 top-2 bottom-2 w-px bg-gray-200 dark:bg-slate-800 hidden"></div>
        
        <li>
          <button 
            onClick={() => scrollToSection('doc-content-area')}
            className={`font-medium block hover:underline text-left transition-colors ${
              !activeHeading ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {currentPageContent?.title}
          </button>
        </li>
        {currentPageContent?.blocks
          .filter((block: DocContentBlock) => block.type === 'heading')
          .map((block: DocContentBlock, index: number) => {
            const id = block.title?.toLowerCase().replace(/\s+/g, '-');
            const isActive = activeHeading === id;
            return (
              <li key={index}>
                <button 
                  onClick={() => id && scrollToSection(id)}
                  className={`transition-colors block text-left w-full truncate ${
                    isActive 
                      ? 'text-indigo-600 dark:text-indigo-400 font-medium translate-x-1' 
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {block.title}
                </button>
              </li>
            );
          })}
      </ul>
    </div>
  );
};
