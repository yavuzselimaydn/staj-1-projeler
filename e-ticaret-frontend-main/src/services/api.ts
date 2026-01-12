import axios, { type AxiosRequestHeaders } from 'axios';
import { toast } from 'sonner';
import { store } from '@/store';
import { ROUTE_PATHS } from '@/constants/routes';
import { logout } from '@/store/slices/authSlice';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? import.meta.env.VITE_API_URL ?? '/';

const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const state = store.getState();
  const token = state.auth.accessToken;

  if (token) {
    if (!config.headers) {
      config.headers = {} as AxiosRequestHeaders;
    }
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    const isAuthRequest =
      typeof error?.config?.url === 'string' &&
      error.config.url.toLowerCase().includes('/auth/login');

    if (status === 401) {
      store.dispatch(logout());
      if (!isAuthRequest) {
        toast.error('Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.');
      }
      if (!isAuthRequest && typeof window !== 'undefined' && window.location.pathname !== ROUTE_PATHS.login) {
        window.location.replace(ROUTE_PATHS.login);
      }
    }

    if (status && status >= 500) {
      toast.error('Sunucu hatası. Lütfen tekrar deneyin.');
    }

    return Promise.reject(error);
  }
);

export { apiClient };
