import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type UserRole = 'admin' | 'guest';

export interface User {
  username: string;
  role: UserRole;
  permissions: Permissions;
}

export interface Permissions {
  canExecuteCommands: boolean;
  canModifyData: boolean;
  canAddNotes: boolean;
  canDeleteNotes: boolean;
  canAddFavorites: boolean;
  canModifySettings: boolean;
  canAccessTerminal: boolean;
  canExportData: boolean;
  canViewDashboard: boolean;
  canViewDocumentation: boolean;
  canViewCommands: boolean;
}

const rolePermissions: Record<UserRole, Permissions> = {
  admin: {
    canExecuteCommands: true,
    canModifyData: true,
    canAddNotes: true,
    canDeleteNotes: true,
    canAddFavorites: true,
    canModifySettings: true,
    canAccessTerminal: true,
    canExportData: true,
    canViewDashboard: true,
    canViewDocumentation: true,
    canViewCommands: true,
  },
  guest: {
    canExecuteCommands: false,
    canModifyData: false,
    canAddNotes: false,
    canDeleteNotes: false,
    canAddFavorites: false,
    canModifySettings: false,
    canAccessTerminal: false,
    canExportData: false,
    canViewDashboard: true,
    canViewDocumentation: true,
    canViewCommands: true,
  },
};

const predefinedUsers: Record<string, { password: string; role: UserRole }> = {
  'Abdullah': { password: '0000', role: 'admin' },
};

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  loginAsGuest: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (username, password) => {
        if (username.toLowerCase() === 'guest') {
          set({
            user: { username: 'Guest', role: 'guest', permissions: rolePermissions.guest },
            isAuthenticated: true,
          });
          return { success: true };
        }

        const userData = predefinedUsers[username];
        if (!userData) {
          return { success: false, error: 'Invalid username' };
        }

        if (userData.password !== password) {
          return { success: false, error: 'Invalid password' };
        }

        set({
          user: {
            username,
            role: userData.role,
            permissions: rolePermissions[userData.role],
          },
          isAuthenticated: true,
        });

        return { success: true };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      loginAsGuest: () => {
        set({
          user: { username: 'Guest', role: 'guest', permissions: rolePermissions.guest },
          isAuthenticated: true,
        });
      },
    }),
    { name: 'isp-noc-auth' }
  )
);

export { rolePermissions };
