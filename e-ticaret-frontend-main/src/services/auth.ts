import { apiClient } from './api';
import type {
  ApiEnvelope,
  ForgotPasswordRequestPayload,
  LoginRequestPayload,
  LoginResponseData,
  LogoutRequestPayload,
  RefreshRequestPayload,
  RefreshResponseData,
  RegisterRequestPayload,
  RegisterResponseData,
  ResetPasswordRequestPayload,
  ValidateTokenRequestPayload,
} from '@/types/auth';

const unwrap = <T>(response: ApiEnvelope<T>) => {
  if (!response.success || response.data === undefined || response.data === null) {
    throw new Error('Unexpected API response');
  }
  return response.data;
};

export const loginRequest = async (payload: LoginRequestPayload) => {
  const { data } = await apiClient.post<ApiEnvelope<LoginResponseData>>('/api/auth/login', payload);
  return unwrap(data);
};

export const logoutRequest = async (payload: LogoutRequestPayload) => {
  const { data } = await apiClient.post<ApiEnvelope<string>>('/api/auth/logout', payload);
  return unwrap(data);
};

export const registerRequest = async (payload: RegisterRequestPayload) => {
  const { data } = await apiClient.post<ApiEnvelope<RegisterResponseData>>('/api/auth/register', payload);
  return unwrap(data);
};

export const refreshTokenRequest = async (payload: RefreshRequestPayload) => {
  const { data } = await apiClient.post<ApiEnvelope<RefreshResponseData>>('/api/auth/refresh', payload);
  return unwrap(data);
};

export const forgotPasswordRequest = async (payload: ForgotPasswordRequestPayload) => {
  const { data } = await apiClient.post<ApiEnvelope<string>>('/api/auth/forgot-password', payload);
  return unwrap(data);
};

export const validateResetTokenRequest = async (payload: ValidateTokenRequestPayload) => {
  const { data } = await apiClient.post<ApiEnvelope<string>>('/api/auth/validate-token', payload);
  return unwrap(data);
};

export const resetPasswordRequest = async (payload: ResetPasswordRequestPayload) => {
  const { data } = await apiClient.post<ApiEnvelope<string>>('/api/auth/reset-password', payload);
  return unwrap(data);
};
