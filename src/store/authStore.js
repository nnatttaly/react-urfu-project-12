import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";
import { useAppContext } from "../context/AppContext.js";
import { persist } from "zustand/middleware";

export const createAuthStore = () => createStore(
  persist(
    (set) => ({
      token: null,
      username: null,
      setAuthData: (token, username) => set({ token, username }),
      clearAuthData: () => set({ token: null, username: null }),
    }),
    {
      name: "auth-storage",
    },
  ),
);

export function useAuthStore(selector) {
  const { authStore } = useAppContext();
  return useStore(authStore, selector);
}
