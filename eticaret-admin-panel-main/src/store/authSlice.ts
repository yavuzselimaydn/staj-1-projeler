import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { type UserProfile } from '@/types/admin'

export interface AuthState {
  user: UserProfile | null
  token: string | null
  refreshToken: string | null
  tokenExpiresAt?: number | null
  isAuthenticated: boolean
}

const initialState: AuthState = {
  user: null,
  token: null,
  refreshToken: null,
  tokenExpiresAt: null,
  isAuthenticated: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (
      state,
      action: PayloadAction<{ user: UserProfile; token: string; refreshToken?: string | null; tokenExpiresAt?: number | null }>,
    ) => {
      state.user = action.payload.user
      state.token = action.payload.token
      state.refreshToken = action.payload.refreshToken ?? null
      state.tokenExpiresAt = action.payload.tokenExpiresAt ?? null
      state.isAuthenticated = true
    },
    logout: (state) => {
      state.user = null
      state.token = null
      state.refreshToken = null
      state.tokenExpiresAt = null
      state.isAuthenticated = false
    },
  },
})

export const { loginSuccess, logout } = authSlice.actions
export default authSlice.reducer
