import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { BookCover } from "./book-cover";
import { OwnershipButton } from "./ownership-button";
import type { Book } from "@/features/books/types";

type BookCardProps = {
  book: Book;
  compact?: boolean;
};

export function BookCard({ book, compact = false }: BookCardProps) {
  return (
    <article className="group min-w-0 overflow-hidden border border-line bg-white p-3 transition-colors hover:border-accent">
      <div className={compact ? "flex min-w-0 gap-3" : "grid min-w-0 grid-cols-[92px_1fr] gap-4 sm:grid-cols-[116px_1fr]"}>
        <Link className="shrink-0" href={`/books/${book.id}`}>
          <BookCover
            className={compact ? "w-16" : "w-full"}
            src={book.coverUrl}
            title={book.title}
          />
        </Link>
        <div className="flex min-w-0 flex-col">
          <div className="min-w-0">
            <Link
              className="pixel-regular block truncate text-sm text-ink group-hover:text-accent"
              href={`/books/${book.id}`}
            >
              {book.title}
            </Link>
            <p className="mt-1 truncate text-sm text-muted">{book.authors.join(", ")}</p>
          </div>

          {!compact ? (
            <dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-muted">
              <div className="min-w-0">
                <dt className="pixel-regular text-[10px] text-ink">Year</dt>
                <dd>{book.publishedYear ?? "Unknown"}</dd>
              </div>
              <div className="min-w-0">
                <dt className="pixel-regular text-[10px] text-ink">Genre</dt>
                <dd className="truncate">{book.genre ?? "Unsorted"}</dd>
              </div>
            </dl>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
            <OwnershipButton book={book} />
            {book.favorite ? <Badge tone="accent">Favorite</Badge> : null}
          </div>
        </div>
      </div>
    </article>
  );
}
