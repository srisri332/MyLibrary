export type OwnershipStatus = "owned" | "not-owned";

export type BookSource = "manual" | "openlibrary";

export type Book = {
  id: string;
  title: string;
  subtitle?: string;
  authors: string[];
  description?: string;
  isbn?: string;
  openLibraryKey?: string;
  coverUrl?: string;
  coverFileName?: string;
  genre?: string;
  language?: string;
  publisher?: string;
  publishedYear?: string;
  pageCount?: number;
  location?: string;
  notes?: string;
  ownership: OwnershipStatus;
  favorite: boolean;
  source: BookSource;
  created: string;
  updated: string;
};

export type BookFormValues = {
  title: string;
  subtitle?: string;
  authors: string[];
  description?: string;
  isbn?: string;
  openLibraryKey?: string;
  coverUrl?: string;
  coverFile?: File;
  genre?: string;
  language?: string;
  publisher?: string;
  publishedYear?: string;
  pageCount?: number;
  location?: string;
  notes?: string;
  ownership: OwnershipStatus;
  favorite: boolean;
  source: BookSource;
};

export type BookFilters = {
  ownership: OwnershipStatus | "all";
  genre: string;
  language: string;
};

export type BookSort = "recent" | "title" | "author" | "year";
