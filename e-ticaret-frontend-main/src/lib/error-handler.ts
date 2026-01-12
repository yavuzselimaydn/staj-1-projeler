import { toast } from '@/lib/toast';
import { isAxiosError } from 'axios';

const DEFAULT_ERROR_MESSAGE = 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.';

export const extractErrorMessage = (error: unknown, fallback = DEFAULT_ERROR_MESSAGE) => {
  if (isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string } | undefined)?.message ??
      error.message ??
      fallback
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

export const handleApiError = (error: unknown, fallback = DEFAULT_ERROR_MESSAGE) => {
  const message = extractErrorMessage(error, fallback);
  const statusCode = isAxiosError(error) ? error.response?.status : undefined;

  if (statusCode === 401 || (statusCode && statusCode >= 500)) {
    return message;
  }

  toast.error(message);
  return message;
};
