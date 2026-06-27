"use client";

import { useQuery } from "@tanstack/react-query";
import { searchOpenLibrary } from "@/lib/openlibrary/api";

export function useOpenLibrarySearch(query: string) {
  return useQuery({
    queryKey: ["openlibrary", "search", query],
    queryFn: () => searchOpenLibrary(query),
    enabled: query.trim().length >= 2,
    staleTime: 1000 * 60 * 10,
    retry: 1
  });
}
