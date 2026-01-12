import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  ChevronRight, AlertCircle, ChevronLeft, FileQuestion
} from 'lucide-react';
import type { DocSection, DocContentBlock, DocProductDocumentation } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useDocumentationProducts, useProductDocumentation } from '@/hooks/useDocumentation';
import { DocSidebar } from '@/components/documentation/DocSidebar';
import { DocContent } from '@/components/documentation/DocContent';
import { DocTableOfContents } from '@/components/documentation/DocTableOfContents';

export const Documentation = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeDoc, setActiveDoc] = useState(searchParams.get('docId') || 'intro');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('doc_expanded_sections');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('doc_expanded_sections', JSON.stringify(expandedSections));
  }, [expandedSections]);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeHeading, setActiveHeading] = useState<string>('');

  // Fetch Products
  const { data: products = [] } = useDocumentationProducts();
  const productIdFromParams = searchParams.get('productId') || '';
  const fallbackProductId = products[0]?.id.toString() ?? '';
  const activeProductId = productIdFromParams || fallbackProductId;

  // Fetch Documentation
  const { 
    data: docData, 
    isLoading: isLoadingDoc,
    isError: isDocError
  } = useProductDocumentation(activeProductId);

  const handleSetActiveDoc = (docId: string, sourceDoc?: DocProductDocumentation) => {
    const doc = sourceDoc ?? docData;
    setActiveDoc(docId);
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      newParams.set('docId', docId);
      return newParams;
    }, { replace: true });
    setIsMobileMenuOpen(false);
    setSearchQuery('');
    const contentArea = document.getElementById('doc-content-area');
    if (contentArea) {
      contentArea.scrollTop = 0;
    }
    if (doc) {
      const section = doc.sections.find((section) =>
        section.items.some((item) => item.id === docId)
      );

      if (section) {
        setExpandedSections((prev) => ({ ...prev, [section.title]: true }));
      }
    }
  };

  // Sync activeDoc with URL and docData
  useEffect(() => {
    if (!docData) return;

    const docIdFromUrl = searchParams.get('docId');
    const firstSection = docData.sections[0];
    const firstDocId = firstSection?.items[0]?.id;

    // Determine target Doc ID
    let targetDocId = docIdFromUrl;

    // If no URL param, or URL param not found in docs, fallback to first doc
    const isValidDoc = docIdFromUrl && docData.sections.some(s => s.items.some(i => i.id === docIdFromUrl));
    
    if (!isValidDoc && firstDocId) {
      targetDocId = firstDocId;
    }

    if (targetDocId) {
      // Update activeDoc if needed
      if (activeDoc !== targetDocId) {
        setActiveDoc(targetDocId);
      }

      // Update URL if needed (only if it was missing or invalid)
      if (docIdFromUrl !== targetDocId) {
         setSearchParams(prev => {
             const newParams = new URLSearchParams(prev);
             newParams.set('docId', targetDocId);
             return newParams;
         }, { replace: true });
      }

      // Expand section
      const section = docData.sections.find(s => s.items.some(i => i.id === targetDocId));
      if (section) {
        setExpandedSections(prev => {
            if (prev[section.title]) return prev; // Already expanded
            return { ...prev, [section.title]: true };
        });
      }
    }
  }, [docData, activeProductId, searchParams]);

  const toggleSection = (title: string) => {
    setExpandedSections(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const currentPageContent = docData?.pages?.[activeDoc];

  // Filter sections based on search query
  const allSections: DocSection[] = docData?.sections ?? [];
  const filteredSections = searchQuery
    ? allSections
        .map((section: DocSection) => ({
          ...section,
          items: section.items.filter((item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase())
          ),
        }))
        .filter((section: DocSection) => section.items.length > 0)
    : allSections;

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value && docData) {
      const newExpanded = docData.sections.reduce<Record<string, boolean>>(
        (acc, section: DocSection) => {
          if (
            section.items.some((item) =>
              item.title.toLowerCase().includes(value.toLowerCase())
            )
          ) {
            acc[section.title] = true;
          }
          return acc;
        },
        {}
      );
      setExpandedSections((prev) => ({ ...prev, ...newExpanded }));
    }
  };

  // ScrollSpy Implementation
  useEffect(() => {
    const contentArea = document.getElementById('doc-content-area');
    if (!contentArea || !currentPageContent) return;

    const handleScroll = () => {
      if (contentArea.scrollTop < 100) {
        setActiveHeading('');
        return;
      }

      const headings = currentPageContent.blocks
        .filter((b: DocContentBlock) => b.type === 'heading')
        .map((b: DocContentBlock) => b.title?.toLowerCase().replace(/\s+/g, '-'));

      for (const id of headings) {
        if (!id) continue;
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top < 300) {
            setActiveHeading(id);
            break;
          }
        }
      }
    };

    contentArea.addEventListener('scroll', handleScroll);
    return () => contentArea.removeEventListener('scroll', handleScroll);
  }, [currentPageContent]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    const container = document.getElementById('doc-content-area');
    if (element && container) {
      container.scrollTo({
        top: element.offsetTop - 32,
        behavior: 'smooth'
      });
      setActiveHeading(id);
    }
  };

  const getNavLinks = () => {
    if (!docData) return { prev: null, next: null };
    const allItems: { id: string; title: string }[] = [];
    docData.sections.forEach((section: DocSection) => {
      section.items.forEach((item) => allItems.push(item));
    });

    const currentIndex = allItems.findIndex(item => item.id === activeDoc);
    const prev = currentIndex > 0 ? allItems[currentIndex - 1] : null;
    const next = currentIndex < allItems.length - 1 ? allItems[currentIndex + 1] : null;

    return { prev, next };
  };

  const { prev, next } = getNavLinks();

  const isTransitioning = docData && !currentPageContent && docData.sections?.length > 0;

  return (
    <div className="flex flex-col md:flex-row min-h-screen md:h-[calc(100vh-64px)] bg-white dark:bg-[#0B1120] overflow-hidden font-sans relative">
      
      <DocSidebar
        products={products}
        activeProductId={activeProductId}
        onProductChange={(value) => {
          setSearchParams(prev => {
            prev.set('productId', value);
            prev.delete('docId');
            return prev;
          }, { replace: true });
          setExpandedSections({});
          setActiveHeading('');
        }}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        isLoading={isLoadingDoc}
        filteredSections={filteredSections}
        expandedSections={expandedSections}
        toggleSection={toggleSection}
        activeDoc={activeDoc}
        onSetActiveDoc={handleSetActiveDoc}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Content Area */}
      <div id="doc-content-area" className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-slate-600 relative">
        <div className="max-w-4xl mx-auto px-6 py-12 md:px-12 md:py-16">
          
          {/* Not Found State */}
          {(isDocError || (!docData && !isLoadingDoc)) && (
             <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-6 animate-fade-in">
               {/* Animated Icon Container */}
               <div className="relative mb-8">
                 <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-3xl animate-pulse"></div>
                 <div className="relative w-32 h-32 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-3xl flex items-center justify-center backdrop-blur-sm border border-indigo-100/50 dark:border-indigo-900/50 shadow-2xl shadow-indigo-500/10">
                   <FileQuestion className="text-indigo-400 dark:text-indigo-500" size={64} strokeWidth={1.5} />
                   <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-orange-400 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
                     <AlertCircle size={18} className="text-white" strokeWidth={2.5} />
                   </div>
                 </div>
               </div>

               {/* Content */}
               <div className="max-w-2xl space-y-4">
                 <h3 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                   Documentation Coming Soon
                 </h3>
                 <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                   The documentation for <span className="font-bold text-indigo-600 dark:text-indigo-400">{products.find(p => p.id.toString() === activeProductId)?.name || 'this product'}</span> is currently being prepared.
                 </p>
                 <p className="text-sm text-gray-500 dark:text-gray-500">
                   Our team is working hard to bring you comprehensive guides and tutorials. Check back soon!
                 </p>
               </div>

               {/* Decorative Elements */}
               <div className="mt-12 flex items-center gap-8 text-sm text-gray-400 dark:text-gray-600">
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
                   <span>In Development</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                   <span>Updates Soon</span>
                 </div>
               </div>
             </div>
          )}

          {/* Loading State */}
          {(isLoadingDoc || isTransitioning) && (
             <div className="space-y-8 animate-pulse">
             <div className="space-y-4 border-b border-gray-100 dark:border-slate-800 pb-8">
               <div className="flex gap-2">
                 <Skeleton className="h-4 w-20" />
                 <Skeleton className="h-4 w-4" />
                 <Skeleton className="h-4 w-32" />
               </div>
               <Skeleton className="h-12 w-3/4" />
               <div className="space-y-2">
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-5/6" />
               </div>
             </div>
             <div className="space-y-6">
               <Skeleton className="h-32 w-full rounded-xl" />
               <div className="space-y-2">
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-full" />
                 <Skeleton className="h-4 w-2/3" />
               </div>
               <Skeleton className="h-48 w-full rounded-xl" />
             </div>
           </div>
          )}

          {/* Content */}
          {!isDocError && !isLoadingDoc && !isTransitioning && currentPageContent && (
            <>
              <DocContent 
                content={currentPageContent} 
                isLoading={false} 
                activeProductType={docData?.name}
              />

              {/* Doc Navigation Footer */}
              <div className="mt-12 pt-10 border-t border-gray-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between gap-6">
                {prev ? (
                  <button 
                    onClick={() => handleSetActiveDoc(prev.id)}
                    className="group flex flex-col items-start p-4 rounded-xl border border-gray-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-all w-full sm:w-1/2"
                  >
                    <span className="text-xs font-medium text-gray-400 mb-1.5 flex items-center gap-1">
                      <ChevronLeft size={12} /> Previous
                    </span>
                    <span className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-left">
                      {prev.title}
                    </span>
                  </button>
                ) : <div className="w-full sm:w-1/2" />}
                
                {next ? (
                  <button 
                    onClick={() => handleSetActiveDoc(next.id)}
                    className="group flex flex-col items-end p-4 rounded-xl border border-gray-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-all w-full sm:w-1/2"
                  >
                    <span className="text-xs font-medium text-gray-400 mb-1.5 flex items-center gap-1">
                      Next <ChevronRight size={12} />
                    </span>
                    <span className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors text-right">
                      {next.title}
                    </span>
                  </button>
                ) : <div className="w-full sm:w-1/2" />}
              </div>
            </>
          )}
        </div>
      </div>

      <DocTableOfContents 
        currentPageContent={currentPageContent}
        activeHeading={activeHeading}
        scrollToSection={scrollToSection}
      />
    </div>
  );
};