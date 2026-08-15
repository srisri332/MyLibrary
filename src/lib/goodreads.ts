import type { Book } from "@/features/books/types";

const GOODREADS_HEADERS = [
  "Book Id",
  "Title",
  "Author",
  "Author l-f",
  "Additional Authors",
  "ISBN",
  "ISBN13",
  "My Rating",
  "Average Rating",
  "Publisher",
  "Binding",
  "Number of Pages",
  "Year Published",
  "Original Publication Year",
  "Date Read",
  "Date Added",
  "Bookshelves",
  "Exclusive Shelf",
  "My Review",
  "Private Notes",
  "Read Count",
  "Recommended For",
  "Recommended By",
  "Notes",
  "URL",
  "Image URL",
  "Small Image URL",
  "Local ID",
];

export function exportBooksToGoodreadsCsv(books: Book[]): string {
  const rows = [GOODREADS_HEADERS];

  for (const book of books) {
    const authors = book.authors?.length ? book.authors.join(", ") : "";
    const rawIsbn = normalizeIsbn(book.isbn ?? "");
    const isbn = formatTextCell(rawIsbn);
    const isbn13 = rawIsbn.length === 13 ? formatTextCell(rawIsbn) : "";
    const yearPublished = book.publishedYear ?? "";
    const pageCount = book.pageCount ? String(book.pageCount) : "";
    const binding = inferBinding(book);
    const dateAdded = formatCsvDate(book.created);
    const bookshelves = book.ownership === "owned" ? "owned" : "to-read";
    const exclusiveShelf = bookshelves;

    rows.push([
      "",
      book.title ?? "",
      authors,
      authors,
      "",
      isbn,
      isbn13,
      "",
      "",
      book.publisher ?? "",
      binding,
      pageCount,
      yearPublished,
      "",
      "",
      dateAdded,
      bookshelves,
      exclusiveShelf,
      book.notes ?? "",
      "",
      "",
      "",
      "",
      "",
      book.coverUrl ?? "",
      book.coverUrl ?? "",
      book.id ?? "",
    ]);
  }

  return rows
    .map((row) =>
      row.map((value) => escapeCsvCell(String(value ?? ""))).join(","),
    )
    .join("\n");
}

export function downloadGoodreadsCsv(
  books: Book[],
  filename = "goodreads-export.csv",
) {
  if (typeof document === "undefined") return;

  const csv = exportBooksToGoodreadsCsv(books);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function normalizeIsbn(value: string): string {
  return value.replace(/[^0-9Xx]/g, "").toUpperCase();
}

function formatTextCell(value: string): string {
  if (!value) return "";
  return `'${value}`;
}

function inferBinding(book: Book): string {
  if (!book.pageCount) return "Paperback";
  return book.pageCount > 250 ? "Hardcover" : "Paperback";
}

function formatCsvDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

function escapeCsvCell(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return /[",\n]/.test(escaped) ? `"${escaped}"` : escaped;
}
