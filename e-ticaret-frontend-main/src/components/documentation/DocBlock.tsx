import { useState } from 'react';
import { Check, Copy, AlertCircle, CheckCircle2, Hash } from 'lucide-react';
import type { DocContentBlock } from '@/types';

interface DocBlockProps {
  block: DocContentBlock;
  index: number;
}

export const DocBlock = ({ block }: Omit<DocBlockProps, 'index'>) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  switch (block.type) {
    case 'text':
      return (
        <p className="text-base text-slate-600 dark:text-slate-400 leading-7 mb-6">
          {block.content}
        </p>
      );
    case 'code':
      return (
        <div className="mb-8 group/code">
          <div className="relative">
            <div className="absolute right-3 top-3 opacity-0 group-hover/code:opacity-100 transition-opacity z-10">
              <button 
                className="p-1.5 bg-white/10 hover:bg-white/20 rounded-md text-white backdrop-blur-sm border border-white/10 transition-all" 
                title="Copy to clipboard"
                onClick={() => handleCopy(block.content as string)}
              >
                {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
              </button>
            </div>
            <div className="bg-[#0F172A] rounded-xl border border-slate-800 shadow-2xl overflow-hidden ring-1 ring-white/5">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-[#1E293B]/50">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <span className="text-[10px] font-medium text-slate-500 font-mono uppercase tracking-wider">{block.variant || 'bash'}</span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto text-slate-300 selection:bg-indigo-500/30">
                <pre>{block.content}</pre>
              </div>
            </div>
          </div>
        </div>
      );
    case 'alert': {
      const alertColors = {
        info: 'blue',
        warning: 'amber',
        success: 'emerald',
        error: 'rose',
      };
      const color = alertColors[block.variant as keyof typeof alertColors] || 'blue';

      return (
        <div className={`bg-${color}-50/50 dark:bg-${color}-950/30 border border-${color}-200 dark:border-${color}-900 p-5 rounded-xl flex gap-4 mb-8 shadow-sm`}>
          <div className={`p-2 rounded-lg bg-${color}-100 dark:bg-${color}-900/50 h-fit`}>
            <AlertCircle className={`text-${color}-600 dark:text-${color}-400`} size={20} />
          </div>
          <div>
            <h4 className={`font-bold text-${color}-900 dark:text-${color}-100 mb-1 text-sm`}>{block.title}</h4>
            <p className={`text-${color}-800 dark:text-${color}-300 text-sm leading-relaxed`}>
              {block.content}
            </p>
          </div>
        </div>
      );
    }
    case 'list':
      return (
        <div className="mb-8">
          <ul className="grid sm:grid-cols-1 gap-3">
            {(block.content as string[]).map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-400">
                <CheckCircle2 size={18} className="text-indigo-500 mt-0.5 shrink-0" /> 
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case 'heading':
      return (
        <h2 
          id={block.title?.toLowerCase().replace(/\s+/g, '-')} 
          className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 mt-12 flex items-center gap-2 scroll-mt-24 group"
        >
          {block.title}
          <a href={`#${block.title?.toLowerCase().replace(/\s+/g, '-')}`} className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 hover:text-indigo-500">
            <Hash size={18} />
          </a>
        </h2>
      );
    default:
      return null;
  }
};
