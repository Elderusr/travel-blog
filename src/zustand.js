import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUserStore = create((set, get) => ({
    user: null,
    setUser: (user) => set({ user }),
    logoutUser: () => set({ user: null }),
}));

export default useUserStore;