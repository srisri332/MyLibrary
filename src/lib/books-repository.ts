"use client";

import type { Book, BookFormValues } from "@/features/books/types";
import { isSupabaseConfigured, localFallbackEnabled } from "@/lib/env";
import {
  createLocalBook,
  deleteLocalBook,
  getLocalBook,
  listLocalBooks,
  updateLocalBook
} from "@/lib/local/books";
import {
  createSupabaseBook,
  deleteSupabaseBook,
  getSupabaseBook,
  listSupabaseBooks,
  updateSupabaseBook
} from "@/lib/supabase/books";

export function getStorageMode(): "supabase" | "local" {
  if (isSupabaseConfigured()) return "supabase";
  if (localFallbackEnabled) return "local";
  return "supabase";
}

export async function listBooks(): Promise<Book[]> {
  return getStorageMode() === "supabase" ? listSupabaseBooks() : listLocalBooks();
}

export async function getBook(id: string): Promise<Book> {
  return getStorageMode() === "supabase" ? getSupabaseBook(id) : getLocalBook(id);
}

export async function createBook(values: BookFormValues): Promise<Book> {
  return getStorageMode() === "supabase"
    ? createSupabaseBook(values)
    : createLocalBook(values);
}

export async function updateBook(
  id: string,
  values: Partial<BookFormValues>
): Promise<Book> {
  return getStorageMode() === "supabase"
    ? updateSupabaseBook(id, values)
    : updateLocalBook(id, values);
}

export async function deleteBook(id: string): Promise<void> {
  return getStorageMode() === "supabase" ? deleteSupabaseBook(id) : deleteLocalBook(id);
}
