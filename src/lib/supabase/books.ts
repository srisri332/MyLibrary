"use client";

import type {
  Book,
  BookFormValues,
  OwnershipStatus,
} from "@/features/books/types";
import { getSupabase } from "./client";
import { toSupabaseError } from "./errors";

const tableName = "books";
const coverBucket = "book-covers";

type BookRow = {
  id: string;
  title: string;
  subtitle: string | null;
  authors: string[] | null;
  description: string | null;
  isbn: string | null;
  open_library_key: string | null;
  cover_path: string | null;
  cover_url: string | null;
  genre: string | null;
  language: string | null;
  publisher: string | null;
  published_year: string | null;
  page_count: number | null;
  location: string | null;
  notes: string | null;
  ownership: OwnershipStatus;
  favorite: boolean | null;
  source: "manual" | "openlibrary" | null;
  created_at: string;
  updated_at: string;
};

export async function listSupabaseBooks(): Promise<Book[]> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw toSupabaseError(error);
  return (data ?? []).map(mapRowToBook);
}

export async function getSupabaseBook(id: string): Promise<Book> {
  const supabase = getSupabase();
  const { data, error } = await supabase
    .from(tableName)
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw toSupabaseError(error);
  return mapRowToBook(data);
}

export async function createSupabaseBook(
  values: BookFormValues,
): Promise<Book> {
  const supabase = getSupabase();

  try {
    const { data, error } = await supabase
      .from(tableName)
      .insert(toJsonPayload(values))
      .select("*")
      .single();

    if (error) throw error;

    if (values.coverFile) {
      const coverPath = await uploadCover(values.coverFile, data.id);
      const { data: updated, error: updateError } = await supabase
        .from(tableName)
        .update({ cover_path: coverPath })
        .eq("id", data.id)
        .select("*")
        .single();

      if (updateError) throw updateError;
      return mapRowToBook(updated);
    }

    return mapRowToBook(data);
  } catch (error) {
    throw toSupabaseError(error);
  }
}

export async function updateSupabaseBook(
  id: string,
  values: Partial<BookFormValues>,
): Promise<Book> {
  const supabase = getSupabase();

  try {
    let coverPath: string | undefined;

    if (values.coverFile) {
      coverPath = await uploadCover(values.coverFile, id);
    }

    const payload = toJsonPayload(values);
    if (coverPath) {
      payload.cover_path = coverPath;
    }

    const { data, error } = await supabase
      .from(tableName)
      .update(payload)
      .eq("id", id)
      .select("*")
      .single();

    if (error) throw error;
    return mapRowToBook(data);
  } catch (error) {
    throw toSupabaseError(error);
  }
}

export async function deleteSupabaseBook(id: string): Promise<void> {
  const supabase = getSupabase();

  const { data: existing, error: readError } = await supabase
    .from(tableName)
    .select("cover_path")
    .eq("id", id)
    .maybeSingle();

  if (readError) throw toSupabaseError(readError);

  const { error } = await supabase.from(tableName).delete().eq("id", id);
  if (error) throw toSupabaseError(error);

  if (existing?.cover_path) {
    await supabase.storage.from(coverBucket).remove([existing.cover_path]);
  }
}

function toJsonPayload(
  values: Partial<BookFormValues>,
): Record<string, unknown> {
  const payload: Record<string, unknown> = {};

  setIfPresent(payload, "title", values.title);
  setIfPresent(payload, "subtitle", values.subtitle);
  setIfPresent(payload, "authors", values.authors);
  setIfPresent(payload, "description", values.description);
  setIfPresent(payload, "isbn", values.isbn);
  setIfPresent(payload, "open_library_key", values.openLibraryKey);
  setIfPresent(payload, "cover_url", values.coverUrl);
  setIfPresent(payload, "genre", values.genre);
  setIfPresent(payload, "language", values.language);
  setIfPresent(payload, "publisher", values.publisher);
  setIfPresent(payload, "published_year", values.publishedYear);
  if (typeof values.pageCount === "number") {
    payload.page_count = values.pageCount;
  }
  setIfPresent(payload, "location", values.location);
  setIfPresent(payload, "notes", values.notes);
  setIfPresent(payload, "ownership", values.ownership);
  if (typeof values.favorite === "boolean") {
    payload.favorite = values.favorite;
  }
  setIfPresent(payload, "source", values.source);

  return payload;
}

function setIfPresent(
  payload: Record<string, unknown>,
  key: string,
  value: unknown,
): void {
  if (value !== undefined) {
    payload[key] = value;
  }
}

async function uploadCover(file: File, bookId: string): Promise<string> {
  const supabase = getSupabase();
  const extension = file.name.split(".").pop() ?? "jpg";
  const path = `${bookId}/${Date.now()}.${extension}`;

  const { error } = await supabase.storage.from(coverBucket).upload(path, file, {
    contentType: file.type,
    upsert: true,
  });

  if (error) throw toSupabaseError(error);
  return path;
}

function mapRowToBook(row: BookRow): Book {
  const coverFromStorage =
    row.cover_path && row.cover_path.trim()
      ? getCoverPublicUrl(row.cover_path)
      : undefined;

  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle ?? undefined,
    authors: normalizeAuthors(row.authors),
    description: row.description ?? undefined,
    isbn: row.isbn ?? undefined,
    openLibraryKey: row.open_library_key ?? undefined,
    coverUrl: coverFromStorage ?? row.cover_url ?? undefined,
    coverFileName: row.cover_path ?? undefined,
    genre: row.genre ?? undefined,
    language: row.language ?? undefined,
    publisher: row.publisher ?? undefined,
    publishedYear: row.published_year ?? undefined,
    pageCount: row.page_count ?? undefined,
    location: row.location ?? undefined,
    notes: row.notes ?? undefined,
    ownership: row.ownership ?? "owned",
    favorite: Boolean(row.favorite),
    source: row.source ?? "manual",
    created: row.created_at,
    updated: row.updated_at,
  };
}

function getCoverPublicUrl(coverPath: string): string {
  const supabase = getSupabase();
  const { data } = supabase.storage.from(coverBucket).getPublicUrl(coverPath);
  return data.publicUrl;
}

function normalizeAuthors(value?: string[] | null): string[] {
  if (Array.isArray(value)) return value.filter(Boolean);
  return ["Unknown"];
}
