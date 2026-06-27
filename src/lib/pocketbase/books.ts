"use client";

import type { RecordModel } from "pocketbase";
import type {
  Book,
  BookFormValues,
  OwnershipStatus,
} from "@/features/books/types";
import { getPocketBase } from "./client";
import { toPocketBaseError } from "./errors";

const collectionName = "books";

type BookRecord = RecordModel & {
  title: string;
  subtitle?: string;
  authors?: string[] | string;
  description?: string;
  isbn?: string;
  open_library_key?: string;
  file?: string;
  cover_url?: string;
  genre?: string;
  language?: string;
  publisher?: string;
  published_year?: string;
  page_count?: number;
  location?: string;
  notes?: string;
  ownership?: OwnershipStatus;
  favorite?: boolean;
  source?: "manual" | "openlibrary";
};

export async function listPocketBaseBooks(): Promise<Book[]> {
  const pb = getPocketBase();
  const records = await pb.collection(collectionName).getFullList<BookRecord>({
    sort: "-created",
  });

  return records.map(mapRecordToBook);
}

export async function getPocketBaseBook(id: string): Promise<Book> {
  const pb = getPocketBase();
  const record = await pb.collection(collectionName).getOne<BookRecord>(id);
  return mapRecordToBook(record);
}

export async function createPocketBaseBook(
  values: BookFormValues,
): Promise<Book> {
  const pb = getPocketBase();
  try {
    console.log("Created record:", values);
    const record = await pb
      .collection(collectionName)
      .create<BookRecord>(toPayload(values));
    return mapRecordToBook(record);
  } catch (error) {
    throw toPocketBaseError(error);
  }
}

export async function updatePocketBaseBook(
  id: string,
  values: Partial<BookFormValues>,
): Promise<Book> {
  const pb = getPocketBase();
  try {
    const record = await pb
      .collection(collectionName)
      .update<BookRecord>(id, toPayload(values));
    return mapRecordToBook(record);
  } catch (error) {
    throw toPocketBaseError(error);
  }
}

export async function deletePocketBaseBook(id: string): Promise<void> {
  const pb = getPocketBase();
  await pb.collection(collectionName).delete(id);
}

function toPayload(
  values: Partial<BookFormValues>,
): FormData | Record<string, unknown> {
  if (values.coverFile) {
    return toFormData(values);
  }

  return toJsonPayload(values);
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
  if (typeof values.pageCount === "number")
    payload.page_count = values.pageCount;
  setIfPresent(payload, "location", values.location);
  setIfPresent(payload, "notes", values.notes);
  setIfPresent(payload, "ownership", values.ownership);
  if (typeof values.favorite === "boolean") payload.favorite = values.favorite;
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

function toFormData(values: Partial<BookFormValues>): FormData {
  const formData = new FormData();

  appendIfPresent(formData, "title", values.title);
  appendIfPresent(formData, "subtitle", values.subtitle);
  if (values.authors)
    formData.append("authors", JSON.stringify(values.authors));
  appendIfPresent(formData, "description", values.description);
  appendIfPresent(formData, "isbn", values.isbn);
  appendIfPresent(formData, "open_library_key", values.openLibraryKey);
  appendIfPresent(formData, "cover_url", values.coverUrl);
  appendIfPresent(formData, "genre", values.genre);
  appendIfPresent(formData, "language", values.language);
  appendIfPresent(formData, "publisher", values.publisher);
  appendIfPresent(formData, "published_year", values.publishedYear);
  if (typeof values.pageCount === "number") {
    formData.append("page_count", String(values.pageCount));
  }
  appendIfPresent(formData, "location", values.location);
  appendIfPresent(formData, "notes", values.notes);
  appendIfPresent(formData, "ownership", values.ownership);
  if (typeof values.favorite === "boolean") {
    formData.append("favorite", String(values.favorite));
  }
  appendIfPresent(formData, "source", values.source);
  if (values.coverFile) {
    formData.append("file", values.coverFile);
  }

  return formData;
}

function appendIfPresent(
  formData: FormData,
  key: string,
  value?: string,
): void {
  if (typeof value === "string") {
    formData.append(key, value);
  }
}

function mapRecordToBook(record: BookRecord): Book {
  const pb = getPocketBase();
  const coverFromFile =
    record.file && record.file.trim()
      ? pb.files.getURL(record, record.file, { thumb: "420x640" })
      : undefined;

  return {
    id: record.id,
    title: record.title,
    subtitle: record.subtitle,
    authors: normalizeAuthors(record.authors),
    description: record.description,
    isbn: record.isbn,
    openLibraryKey: record.open_library_key,
    coverUrl: coverFromFile ?? record.cover_url,
    coverFileName: record.file,
    genre: record.genre,
    language: record.language,
    publisher: record.publisher,
    publishedYear: record.published_year,
    pageCount: record.page_count,
    location: record.location,
    notes: record.notes,
    ownership: record.ownership ?? "owned",
    favorite: Boolean(record.favorite),
    source: record.source ?? "manual",
    created: record.created,
    updated: record.updated,
  };
}

function normalizeAuthors(value?: string[] | string): string[] {
  if (Array.isArray(value)) return value.filter(Boolean) as string[];
  if (!value) return ["Unknown"];

  if (typeof value !== "string") {
    return ["Unknown"];
  }

  try {
    const parsed = JSON.parse(value) as unknown;
    if (Array.isArray(parsed)) return parsed.filter(Boolean) as string[];
  } catch {
    // PocketBase JSON fields should not arrive here, but old text fields may.
  }

  return value
    .split(",")
    .map((author) => author.trim())
    .filter(Boolean);
}
