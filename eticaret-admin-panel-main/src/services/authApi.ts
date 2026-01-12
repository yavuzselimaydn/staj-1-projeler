import { apiClient } from './apiClient'
import type { ApiResponse, AuthResponse } from '@/types/admin'

export const authApi = {
  async login(payload: { usernameOrEmail: string; password: string }) {
    const res = await apiClient.post<ApiResponse<AuthResponse>>('/api/auth/login', payload)
    return res.data.data
  },
}
