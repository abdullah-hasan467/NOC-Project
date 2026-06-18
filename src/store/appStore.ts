import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  theme: 'dark' | 'light';
  sidebarCollapsed: boolean;
  favorites: string[];
  recentCommands: { id: string; command: string; vendor: string; timestamp: number }[];
  notes: { id: string; title: string; content: string; timestamp: number }[];
  customCommands: { id: string; name: string; command: string; vendor: string; category: string }[];
  searchQuery: string;

  setTheme: (theme: 'dark' | 'light') => void;
  toggleSidebar: () => void;
  toggleFavorite: (id: string) => void;
  addRecentCommand: (cmd: { id: string; command: string; vendor: string }) => void;
  addNote: (note: { title: string; content: string }) => void;
  updateNote: (id: string, updates: Partial<{ title: string; content: string }>) => void;
  deleteNote: (id: string) => void;
  addCustomCommand: (cmd: { name: string; command: string; vendor: string; category: string }) => void;
  deleteCustomCommand: (id: string) => void;
  setSearchQuery: (q: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      sidebarCollapsed: false,
      favorites: [],
      recentCommands: [],
      notes: [],
      customCommands: [],
      searchQuery: '',

      setTheme: (theme) => {
        set({ theme });
        if (theme === 'light') {
          document.documentElement.classList.add('light');
          document.body.classList.add('light');
        } else {
          document.documentElement.classList.remove('light');
          document.body.classList.remove('light');
        }
      },

      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

      toggleFavorite: (id) => {
        const { favorites } = get();
        set({
          favorites: favorites.includes(id)
            ? favorites.filter((f) => f !== id)
            : [...favorites, id],
        });
      },

      addRecentCommand: (cmd) => {
        const { recentCommands } = get();
        const filtered = recentCommands.filter((r) => r.id !== cmd.id).slice(0, 49);
        set({ recentCommands: [{ ...cmd, timestamp: Date.now() }, ...filtered] });
      },

      addNote: (note) => {
        set((s) => ({
          notes: [{ ...note, id: Date.now().toString(), timestamp: Date.now() }, ...s.notes],
        }));
      },

      updateNote: (id, updates) => {
        set((s) => ({
          notes: s.notes.map((n) => (n.id === id ? { ...n, ...updates, timestamp: Date.now() } : n)),
        }));
      },

      deleteNote: (id) => {
        set((s) => ({ notes: s.notes.filter((n) => n.id !== id) }));
      },

      addCustomCommand: (cmd) => {
        set((s) => ({
          customCommands: [{ ...cmd, id: Date.now().toString() }, ...s.customCommands],
        }));
      },

      deleteCustomCommand: (id) => {
        set((s) => ({ customCommands: s.customCommands.filter((c) => c.id !== id) }));
      },

      setSearchQuery: (searchQuery) => set({ searchQuery }),
    }),
    { name: 'isp-noc-store' }
  )
);
