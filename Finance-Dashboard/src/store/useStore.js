import { create } from "zustand";
import { mockTransactions } from "../data/mockData";

export const useStore = create((set) => ({
  role: "viewer",
  darkMode: false,
  filter: "all",
  search: "",
  transactions: mockTransactions,

  setRole: (role) => set({ role }),
  toggleDark: () => set((s) => ({ darkMode: !s.darkMode })),
  setFilter: (filter) => set({ filter }),
  setSearch: (search) => set({ search }),

  addTransaction: (txn) =>
    set((s) => ({ transactions: [...s.transactions, txn] })),
}));
