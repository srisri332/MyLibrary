"use client";

import { PageHeading } from "@/components/app/page-heading";
import { BookForm } from "@/components/book/book-form";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { useBook } from "@/features/books/queries";

export function EditBookPage({ id }: { id: string }) {
  const book = useBook(id);

  if (book.isLoading) {
    return (
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <Skeleton className="aspect-[2/3]" />
        <Skeleton className="h-[720px]" />
      </div>
    );
  }

  if (book.isError || !book.data) {
    return (
      <Notice title="Could not load book" tone="error">
        {(book.error as Error)?.message ?? "Book not found."}
      </Notice>
    );
  }

  return (
    <>
      <PageHeading
        description="Adjust imported metadata, ownership, notes, and local cover images."
        eyebrow="Edit book"
        title="EDIT BOOK_"
      />
      <BookForm book={book.data} mode="edit" />
    </>
  );
}
