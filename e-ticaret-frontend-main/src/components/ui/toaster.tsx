import { Toaster as SonnerToaster, type ToasterProps } from 'sonner';
import { cn } from '@/lib/utils';

const classNames = {
  toast:
    'group pointer-events-auto flex w-[360px] items-start gap-3 rounded-xl border bg-white/90 p-4 shadow-lg shadow-indigo-500/10 backdrop-blur-lg transition-all duration-300 dark:bg-slate-900/90 dark:border-slate-800 data-[type=success]:border-emerald-100 data-[type=success]:bg-emerald-50 data-[type=success]:shadow-emerald-500/15 dark:data-[type=success]:border-emerald-900/40 dark:data-[type=success]:bg-emerald-900/30 data-[type=error]:border-rose-100 data-[type=error]:bg-rose-50 data-[type=error]:shadow-rose-500/15 dark:data-[type=error]:border-rose-900/40 dark:data-[type=error]:bg-rose-900/30 data-[type=info]:border-indigo-100 data-[type=info]:bg-indigo-50 data-[type=info]:shadow-indigo-500/15 dark:data-[type=info]:border-indigo-900/40 dark:data-[type=info]:bg-indigo-900/30 data-[type=warning]:border-amber-100 data-[type=warning]:bg-amber-50 data-[type=warning]:shadow-amber-500/15 dark:data-[type=warning]:border-amber-900/40 dark:data-[type=warning]:bg-amber-900/30',
  title:
    'text-sm font-semibold text-slate-900 dark:text-slate-50 data-[type=error]:text-rose-900 data-[type=warning]:text-amber-900 data-[type=success]:text-emerald-900 data-[type=info]:text-indigo-900 dark:data-[type=error]:text-rose-50 dark:data-[type=warning]:text-amber-50 dark:data-[type=success]:text-emerald-50 dark:data-[type=info]:text-indigo-50',
  description:
    'text-xs text-slate-600 dark:text-slate-300 data-[type=error]:text-rose-800 data-[type=warning]:text-amber-800 data-[type=success]:text-emerald-800 data-[type=info]:text-indigo-800 dark:data-[type=error]:text-rose-100 dark:data-[type=warning]:text-amber-100 dark:data-[type=success]:text-emerald-100 dark:data-[type=info]:text-indigo-100',
  icon:
    'mt-0.5 text-indigo-600 dark:text-indigo-400 data-[type=success]:text-emerald-600 data-[type=warning]:text-amber-600 data-[type=error]:text-rose-600 dark:data-[type=success]:text-emerald-400 dark:data-[type=warning]:text-amber-400 dark:data-[type=error]:text-rose-400',
  closeButton:
    'text-slate-400 hover:text-slate-900 dark:text-slate-500 dark:hover:text-slate-100 transition-colors data-[type=success]:hover:text-emerald-700 data-[type=warning]:hover:text-amber-700 data-[type=error]:hover:text-rose-700 data-[type=info]:hover:text-indigo-700',
  actionButton:
    'rounded-lg bg-indigo-600 text-white px-3 py-2 text-xs font-medium shadow-md hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors',
  cancelButton:
    'rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-200 dark:hover:bg-slate-800/80 transition-colors',
};

export function Toaster({ className, toastOptions, ...props }: ToasterProps) {
  return (
    <SonnerToaster
      position="bottom-right"
      closeButton
      duration={3000}
      className={cn('toaster', className)}
      toastOptions={{
        classNames: {
          ...classNames,
          ...toastOptions?.classNames,
        },
        ...toastOptions,
      }}
      {...props}
    />
  );
}
