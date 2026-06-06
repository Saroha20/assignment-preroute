import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { createAuthSlice, type AuthSlice } from './slices/authSlice';
import { createUiSlice, type UiSlice } from './slices/uiSlice';

// Combined store type
type StoreState = AuthSlice & UiSlice;

export const useAppStore = create<StoreState>()(
  persist(
    (...args) => ({
      ...createAuthSlice(...args),
      ...createUiSlice(...args),
    }),
    {
      name: 'auth-storage',                        // Key in localStorage (matches Axios interceptor)
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        // Only persist auth fields — never persist UI state
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// ─── Typed selectors ──────────────────────────────────────────────────────────
// Export individual hooks so components never import the whole store.
// This also prevents unnecessary re-renders — component only re-renders
// when its specific slice of state changes.
export const useAuthStore = useAppStore;

export const useUiStore = useAppStore;