import { create } from "zustand";
import type { UserProfile } from "../types";

interface AuthStore {
  isAuthenticated: boolean;
  principal: string | null;
  profile: UserProfile | null;
  isLoading: boolean;

  setAuth: (principal: string) => void;
  setProfile: (profile: UserProfile) => void;
  clearAuth: () => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  isAuthenticated: false,
  principal: null,
  profile: null,
  isLoading: true,

  setAuth: (principal: string) => set({ isAuthenticated: true, principal }),

  setProfile: (profile: UserProfile) => set({ profile }),

  clearAuth: () =>
    set({ isAuthenticated: false, principal: null, profile: null }),

  setLoading: (isLoading: boolean) => set({ isLoading }),
}));
