import { create } from "zustand";
import type { IUserStore } from "../types/user";

export const useUserStore = create<IUserStore>((set) => ({
    addedUsers: [],
    deletedUserIds: [],

    addUser: (user) =>
        set((state) => ({ addedUsers: [...state.addedUsers, user] })),

    deleteUser: (id) =>
        set((state) => ({ deletedUserIds: [...state.deletedUserIds, id] })),

    updateUser: (id, updatedData) =>
        set((state) => ({
            addedUsers: state.addedUsers.map((u) =>
                u.id === id ? { ...u, ...updatedData } : u
            ),
        })),

    clear: () => set({ addedUsers: [], deletedUserIds: [] }),
}));
