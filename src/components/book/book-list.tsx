import { EmptyState } from "@/components/ui/empty-state";
import { LinkButton } from "@/components/ui/link-button";
import { PlusIcon } from "@/components/ui/icons";
import type { Book } from "@/features/books/types";
import { BookCard } from "./book-card";

type BookListProps = {
  books: Book[];
  view?: "grid" | "list";
};

export function BookList({ books, view = "grid" }: BookListProps) {
  if (!books.length) {
    return (
      <EmptyState
        action={
          <LinkButton href='/search' icon={<PlusIcon />} variant='primary'>
            Add Book
          </LinkButton>
        }
        description='Try another search, reset filters, or add a new book from OpenLibrary.'
        title='NO BOOKS FOUND_'
      />
    );
  }

  return (
    <div
      className={
        view === "grid"
          ? "grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3"
          : "grid min-w-0 gap-3"
      }>
      {books.map((book) => (
        <BookCard book={book} compact={view === "list"} key={book.id} />
      ))}
    </div>
  );
}
