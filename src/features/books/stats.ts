import type { Book } from "./types";

export function getLibraryStats(books: Book[]) {
  const owned = books.filter((book) => book.ownership === "owned").length;
  const notOwned = books.length - owned;
  const withNotes = books.filter((book) => book.notes?.trim()).length;
  const genres = new Set(books.map((book) => book.genre).filter(Boolean));

  return {
    total: books.length,
    owned,
    notOwned,
    withNotes,
    genres: genres.size
  };
}

export function getRecentlyAdded(books: Book[], count = 4): Book[] {
  return [...books]
    .sort((a, b) => new Date(b.created).getTime() - new Date(a.created).getTime())
    .slice(0, count);
}
