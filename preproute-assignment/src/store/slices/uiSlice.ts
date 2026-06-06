import type { StateCreator } from 'zustand';

export interface UiSlice {
  isGlobalLoading: boolean;
  setGlobalLoading: (loading: boolean) => void;
}

export const createUiSlice: StateCreator<UiSlice> = (set) => ({
  isGlobalLoading: false,

  setGlobalLoading: (loading) =>
    set({ isGlobalLoading: loading }),
});