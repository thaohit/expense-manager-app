import create from 'zustand';

/**
 * UI store state interface.
 * - `sidebarOpen`: whether the left sidebar is open
 * - `page`: current pagination page for lists
 */
export type UIState = {
  sidebarOpen: boolean;
  page: number;
  /** Toggle the `sidebarOpen` state. */
  toggleSidebar: () => void;
  /** Set the current page. */
  setPage: (p: number) => void;
};

/**
 * Zustand store for small UI state used across the app.
 * We keep this minimal to satisfy the Sprint 7 deliverable for having a global store.
 */
const useUIStore = create<UIState>((set) => ({
  // whether the sidebar/drawer is open
  sidebarOpen: false,
  // current page for paginated lists
  page: 1,

  // Toggle the sidebar open/closed
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  // Set the current page to a specified value
  setPage: (p: number) => set(() => ({ page: p })),
}));

export default useUIStore;
