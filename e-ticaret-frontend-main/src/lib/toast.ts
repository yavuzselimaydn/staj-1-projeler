import { toast as sonnerToast, type ExternalToast } from 'sonner';

type ToastMessage = Parameters<typeof sonnerToast>[0];
type ToastOptions = Parameters<typeof sonnerToast>[1];

const withId = (type: string, message: ToastMessage, options?: ExternalToast) => ({
  ...options,
  id: options?.id ?? (typeof message === 'string' ? `${type}-${message}` : type),
});

const toast = ((message: ToastMessage, options?: ToastOptions) =>
  sonnerToast(message, withId('toast', message, options))) as typeof sonnerToast;

toast.error = (message, options) => sonnerToast.error(message, withId('error', message, options));
toast.success = (message, options) => sonnerToast.success(message, withId('success', message, options));
toast.info = (message, options) => sonnerToast.info(message, withId('info', message, options));
toast.warning = (message, options) => sonnerToast.warning(message, withId('warning', message, options));
toast.loading = (message, options) => sonnerToast.loading(message, withId('loading', message, options));
toast.custom = sonnerToast.custom;
toast.promise = sonnerToast.promise;
toast.dismiss = sonnerToast.dismiss;

export { toast };
