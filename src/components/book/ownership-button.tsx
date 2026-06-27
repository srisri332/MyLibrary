"use client";

import { Button } from "@/components/ui/button";
import { useUpdateBook } from "@/features/books/queries";
import type { Book } from "@/features/books/types";

export function OwnershipButton({ book }: { book: Book }) {
  const updateBook = useUpdateBook();
  const next = book.ownership === "owned" ? "not-owned" : "owned";

  return (
    <Button
      aria-label={`Mark ${book.title} as ${next === "owned" ? "owned" : "not owned"}`}
      disabled={updateBook.isPending}
      onClick={() =>
        updateBook.mutate({
          id: book.id,
          values: { ownership: next }
        })
      }
      size="sm"
      variant={book.ownership === "owned" ? "primary" : "secondary"}
    >
      {book.ownership === "owned" ? "Owned" : "Not Owned"}
    </Button>
  );
}
