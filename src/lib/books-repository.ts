"use client";

import type { Book, BookFormValues } from "@/features/books/types";
import { isPocketBaseConfigured, localFallbackEnabled } from "@/lib/env";
import {
  createLocalBook,
  deleteLocalBook,
  getLocalBook,
  listLocalBooks,
  updateLocalBook
} from "@/lib/local/books";
import {
  createPocketBaseBook,
  deletePocketBaseBook,
  getPocketBaseBook,
  listPocketBaseBooks,
  updatePocketBaseBook
} from "@/lib/pocketbase/books";

export function getStorageMode(): "pocketbase" | "local" {
  if (isPocketBaseConfigured()) return "pocketbase";
  if (localFallbackEnabled) return "local";
  return "pocketbase";
}

export async function listBooks(): Promise<Book[]> {
  return getStorageMode() === "pocketbase" ? listPocketBaseBooks() : listLocalBooks();
}

export async function getBook(id: string): Promise<Book> {
  return getStorageMode() === "pocketbase" ? getPocketBaseBook(id) : getLocalBook(id);
}

export async function createBook(values: BookFormValues): Promise<Book> {
  return getStorageMode() === "pocketbase"
    ? createPocketBaseBook(values)
    : createLocalBook(values);
}

export async function updateBook(
  id: string,
  values: Partial<BookFormValues>
): Promise<Book> {
  return getStorageMode() === "pocketbase"
    ? updatePocketBaseBook(id, values)
    : updateLocalBook(id, values);
}

export async function deleteBook(id: string): Promise<void> {
  return getStorageMode() === "pocketbase" ? deletePocketBaseBook(id) : deleteLocalBook(id);
}
