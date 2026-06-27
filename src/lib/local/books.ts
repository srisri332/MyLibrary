"use client";

import type { Book, BookFormValues } from "@/features/books/types";

const storageKey = "my-book-library:books:v1";

const seedBooks: Book[] = [
  {
    id: "local-dune",
    title: "Dune",
    authors: ["Frank Herbert"],
    description:
      "A science fiction novel set on the desert planet Arrakis, where ecology, politics, power, and destiny collide.",
    isbn: "0441013597",
    openLibraryKey: "/works/OL893415W",
    coverUrl: "https://covers.openlibrary.org/b/id/8108694-L.jpg",
    genre: "Science Fiction",
    language: "English",
    publisher: "Ace",
    publishedYear: "1965",
    location: "Living Room",
    ownership: "owned",
    favorite: true,
    source: "openlibrary",
    created: "2026-01-13T08:30:00.000Z",
    updated: "2026-01-13T08:30:00.000Z"
  },
  {
    id: "local-hobbit",
    title: "The Hobbit",
    authors: ["J.R.R. Tolkien"],
    description: "Bilbo Baggins leaves the Shire for an unexpected journey.",
    isbn: "054792822X",
    openLibraryKey: "/works/OL262758W",
    coverUrl: "https://covers.openlibrary.org/b/id/6979861-L.jpg",
    genre: "Fantasy",
    language: "English",
    publisher: "Houghton Mifflin",
    publishedYear: "1937",
    location: "Study",
    ownership: "owned",
    favorite: false,
    source: "openlibrary",
    created: "2026-01-12T08:30:00.000Z",
    updated: "2026-01-12T08:30:00.000Z"
  },
  {
    id: "local-1984",
    title: "1984",
    authors: ["George Orwell"],
    description: "A dystopian novel about surveillance, language, and power.",
    isbn: "0451524934",
    openLibraryKey: "/works/OL1168083W",
    coverUrl: "https://covers.openlibrary.org/b/id/7222246-L.jpg",
    genre: "Dystopian",
    language: "English",
    publisher: "Signet",
    publishedYear: "1949",
    location: "Bedroom",
    ownership: "owned",
    favorite: false,
    source: "openlibrary",
    created: "2026-01-11T08:30:00.000Z",
    updated: "2026-01-11T08:30:00.000Z"
  }
];

export async function listLocalBooks(): Promise<Book[]> {
  return readBooks();
}

export async function getLocalBook(id: string): Promise<Book> {
  const book = readBooks().find((item) => item.id === id);
  if (!book) throw new Error("Book not found.");
  return book;
}

export async function createLocalBook(values: BookFormValues): Promise<Book> {
  const now = new Date().toISOString();
  const coverFromFile = values.coverFile ? await fileToDataUrl(values.coverFile) : undefined;
  const book: Book = {
    ...values,
    id: createId(),
    coverUrl: coverFromFile ?? values.coverUrl,
    coverFileName: values.coverFile?.name,
    created: now,
    updated: now
  };

  const books = [book, ...readBooks()];
  writeBooks(books);
  return book;
}

export async function updateLocalBook(
  id: string,
  values: Partial<BookFormValues>
): Promise<Book> {
  const books = readBooks();
  const index = books.findIndex((item) => item.id === id);
  if (index === -1) throw new Error("Book not found.");

  const coverFromFile = values.coverFile ? await fileToDataUrl(values.coverFile) : undefined;
  const updated: Book = {
    ...books[index],
    ...values,
    coverUrl: coverFromFile ?? values.coverUrl ?? books[index].coverUrl,
    coverFileName: values.coverFile?.name ?? books[index].coverFileName,
    updated: new Date().toISOString()
  };

  books[index] = updated;
  writeBooks(books);
  return updated;
}

export async function deleteLocalBook(id: string): Promise<void> {
  writeBooks(readBooks().filter((book) => book.id !== id));
}

export function exportLocalBooks(): string {
  return JSON.stringify(readBooks(), null, 2);
}

export function replaceLocalBooks(books: Book[]): void {
  writeBooks(books);
}

function readBooks(): Book[] {
  if (typeof window === "undefined") return seedBooks;

  const existing = window.localStorage.getItem(storageKey);
  if (!existing) {
    writeBooks(seedBooks);
    return seedBooks;
  }

  try {
    const parsed = JSON.parse(existing) as Book[];
    return Array.isArray(parsed) ? parsed : seedBooks;
  } catch {
    return seedBooks;
  }
}

function writeBooks(books: Book[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey, JSON.stringify(books));
}

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `local-${Date.now()}`;
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read cover image."));
    reader.readAsDataURL(file);
  });
}
