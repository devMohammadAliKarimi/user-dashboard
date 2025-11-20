import { create } from "zustand";
import type { IThemeStore, Theme } from "../types";

export const useThemeStore = create<IThemeStore>((set) => ({
    theme: (localStorage.getItem("theme") as Theme) || "light",

    toggleTheme: () =>
        set((state) => {
            const newTheme: Theme = state.theme === "light" ? "dark" : "light";
            localStorage.setItem("theme", newTheme);
            return { theme: newTheme };
        }),

    setTheme: (t) => {
        localStorage.setItem("theme", t);
        set({ theme: t });
    }
}));
