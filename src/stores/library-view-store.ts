"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BookFilters, BookSort } from "@/features/books/types";

type LibraryViewState = {
  query: string;
  filters: BookFilters;
  sort: BookSort;
  view: "grid" | "list";
  setQuery: (query: string) => void;
  setFilter: <K extends keyof BookFilters>(key: K, value: BookFilters[K]) => void;
  setSort: (sort: BookSort) => void;
  setView: (view: "grid" | "list") => void;
  reset: () => void;
};

const defaultFilters: BookFilters = {
  ownership: "all",
  genre: "",
  language: ""
};

export const useLibraryViewStore = create<LibraryViewState>()(
  persist(
    (set) => ({
      query: "",
      filters: defaultFilters,
      sort: "recent",
      view: "grid",
      setQuery: (query) => set({ query }),
      setFilter: (key, value) =>
        set((state) => ({
          filters: {
            ...state.filters,
            [key]: value
          }
        })),
      setSort: (sort) => set({ sort }),
      setView: (view) => set({ view }),
      reset: () =>
        set({
          query: "",
          filters: defaultFilters,
          sort: "recent"
        })
    }),
    {
      name: "my-book-library:view"
    }
  )
);
