import { normalizeSearch } from "@/lib/utils";
import type { Book, BookFilters, BookSort } from "./types";

export function filterBooks(
  books: Book[],
  query: string,
  filters: BookFilters,
  sort: BookSort
): Book[] {
  const search = normalizeSearch(query);

  return books
    .filter((book) => {
      if (filters.ownership !== "all" && book.ownership !== filters.ownership) {
        return false;
      }

      if (filters.genre && book.genre !== filters.genre) {
        return false;
      }

      if (filters.language && book.language !== filters.language) {
        return false;
      }

      if (!search) return true;

      const haystack = [
        book.title,
        book.subtitle,
        ...book.authors,
        book.genre,
        book.isbn,
        book.publisher,
        book.notes
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(search);
    })
    .sort((a, b) => compareBooks(a, b, sort));
}

export function getBookFacets(books: Book[]) {
  return {
    genres: uniqueSorted(books.map((book) => book.genre)),
    languages: uniqueSorted(books.map((book) => book.language))
  };
}

function uniqueSorted(values: Array<string | undefined>): string[] {
  return Array.from(new Set(values.filter(Boolean) as string[])).sort((a, b) =>
    a.localeCompare(b)
  );
}

function compareBooks(a: Book, b: Book, sort: BookSort): number {
  switch (sort) {
    case "title":
      return a.title.localeCompare(b.title);
    case "author":
      return (a.authors[0] ?? "").localeCompare(b.authors[0] ?? "");
    case "year":
      return (b.publishedYear ?? "").localeCompare(a.publishedYear ?? "");
    case "recent":
    default:
      return new Date(b.created).getTime() - new Date(a.created).getTime();
  }
}
