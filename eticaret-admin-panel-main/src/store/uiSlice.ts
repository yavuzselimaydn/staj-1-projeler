import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type ThemeMode = 'light' | 'dark'

export interface UiState {
  sidebarOpen: boolean
  theme: ThemeMode
  customTrail: string | null
}

const initialState: UiState = {
  sidebarOpen: false,
  theme: 'light',
  customTrail: null,
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.theme = action.payload
    },
    setCustomTrail: (state, action: PayloadAction<string | null>) => {
      state.customTrail = action.payload
    },
  },
})

export const { toggleSidebar, setSidebarOpen, setTheme, setCustomTrail } = uiSlice.actions
export default uiSlice.reducer
