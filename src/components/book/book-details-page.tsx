"use client";

import { useRouter } from "next/navigation";
import { BookCover } from "@/components/book/book-cover";
import { OwnershipButton } from "@/components/book/ownership-button";
import { PageHeading } from "@/components/app/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LinkButton } from "@/components/ui/link-button";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeftIcon, EditIcon, ExternalIcon, TrashIcon } from "@/components/ui/icons";
import { useBook, useDeleteBook } from "@/features/books/queries";
import { formatDate } from "@/lib/utils";

export function BookDetailsPage({ id }: { id: string }) {
  const router = useRouter();
  const book = useBook(id);
  const deleteBook = useDeleteBook();

  if (book.isLoading) {
    return <BookDetailsSkeleton />;
  }

  if (book.isError || !book.data) {
    return (
      <Notice title="Could not load book" tone="error">
        {(book.error as Error)?.message ?? "Book not found."}
      </Notice>
    );
  }

  const data = book.data;

  async function handleDelete() {
    if (!window.confirm(`Delete "${data.title}" from your library?`)) return;
    await deleteBook.mutateAsync(data.id);
    router.push("/library");
  }

  return (
    <>
      <div className="mb-4">
        <LinkButton href="/library" icon={<ChevronLeftIcon />} size="sm" variant="ghost">
          Back
        </LinkButton>
      </div>

      <PageHeading
        action={
          <>
            <LinkButton href={`/books/${data.id}/edit`} icon={<EditIcon />} variant="secondary">
              Edit
            </LinkButton>
            <Button
              disabled={deleteBook.isPending}
              icon={<TrashIcon />}
              onClick={() => void handleDelete()}
              variant="danger"
            >
              Delete
            </Button>
          </>
        }
        description={data.authors.join(", ")}
        eyebrow={data.source === "openlibrary" ? "OpenLibrary import" : "Manual entry"}
        title={`${data.title}_`}
      />

      <article className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-4">
          <BookCover priority className="mx-auto w-full max-w-72" src={data.coverUrl} title={data.title} />
          <div className="flex flex-wrap gap-2">
            <OwnershipButton book={data} />
            {data.favorite ? <Badge tone="accent">Favorite</Badge> : null}
            {data.genre ? <Badge tone="muted">{data.genre}</Badge> : null}
          </div>
        </aside>

        <section className="border border-line bg-white">
          <div className="grid border-b border-line sm:grid-cols-3">
            <Meta label="Published" value={data.publishedYear} />
            <Meta label="Language" value={data.language} />
            <Meta label="Location" value={data.location} />
            <Meta label="Publisher" value={data.publisher} />
            <Meta label="Pages" value={data.pageCount ? String(data.pageCount) : undefined} />
            <Meta label="ISBN" value={data.isbn} />
          </div>

          <div className="grid gap-6 p-5 sm:p-6">
            <section>
              <h2 className="pixel-regular text-sm text-accent">Details</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-ink">
                {data.description || "No description has been added yet."}
              </p>
            </section>

            <section>
              <h2 className="pixel-regular text-sm text-accent">Notes</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-ink">
                {data.notes || "No family notes yet."}
              </p>
            </section>

            <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5 text-xs text-muted">
              <span>Added {formatDate(data.created)}</span>
              <span>Updated {formatDate(data.updated)}</span>
              {data.openLibraryKey ? (
                <a
                  className="pixel-regular inline-flex items-center gap-2 text-accent hover:underline"
                  href={`https://openlibrary.org${data.openLibraryKey}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  OpenLibrary <ExternalIcon size={14} />
                </a>
              ) : null}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}

function Meta({ label, value }: { label: string; value?: string }) {
  return (
    <div className="border-b border-line p-4 last:border-b-0 sm:border-r sm:last:border-r-0">
      <dt className="pixel-regular text-[10px] text-accent">{label}</dt>
      <dd className="mt-2 truncate text-sm text-ink">{value || "Unknown"}</dd>
    </div>
  );
}

function BookDetailsSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <Skeleton className="aspect-[2/3] max-w-72" />
      <div className="space-y-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-80 w-full" />
      </div>
    </div>
  );
}
