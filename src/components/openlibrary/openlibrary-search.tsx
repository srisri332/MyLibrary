"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { LinkButton } from "@/components/ui/link-button";
import { Notice } from "@/components/ui/notice";
import { Skeleton } from "@/components/ui/skeleton";
import { BookCover } from "@/components/book/book-cover";
import { PlusIcon, SearchIcon } from "@/components/ui/icons";
import { useCreateBook } from "@/features/books/queries";
import { useOpenLibrarySearch } from "@/features/openlibrary/queries";
import type { OpenLibraryBookCandidate } from "@/lib/openlibrary/types";

export function OpenLibrarySearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(query);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const search = useOpenLibrarySearch(debouncedQuery);
  const createBook = useCreateBook();
  const debouncedHint = useMemo(
    () => query.trim().length > 0 && query.trim().length < 2,
    [query],
  );

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setDebouncedQuery(query.trim());
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [query]);

  async function importCandidate(candidate: OpenLibraryBookCandidate) {
    setSelectedKey(candidate.key);

    try {
      const created = await createBook.mutateAsync({
        title: candidate.title,
        subtitle: candidate.subtitle,
        authors: candidate.authors,
        isbn: candidate.isbn,
        openLibraryKey: candidate.key,
        coverUrl: candidate.coverUrl,
        genre: candidate.genre,
        language: candidate.language ?? "English",
        publisher: candidate.publisher,
        publishedYear: candidate.publishedYear,
        ownership: "owned",
        favorite: false,
        source: "openlibrary",
      });

      router.push(`/books/${created.id}/edit`);
    } finally {
      setSelectedKey(null);
    }
  }

  return (
    <div className='grid gap-5'>
      <div className='border border-line bg-white p-3'>
        <label
          className='pixel-regular mb-2 block text-xs text-accent'
          htmlFor='openlibrary-search'>
          Search OpenLibrary
        </label>
        <div className='flex gap-2'>
          <div className='relative flex-1'>
            <SearchIcon className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink' />
            <Input
              autoComplete='off'
              id='openlibrary-search'
              onChange={(event) => setQuery(event.target.value)}
              placeholder='Title, author, or ISBN'
              value={query}
            />
          </div>
          <LinkButton
            className='hidden sm:inline-flex'
            href='/add/manual'
            icon={<PlusIcon />}>
            Manual
          </LinkButton>
        </div>
        {debouncedHint ? (
          <p className='mt-2 text-xs text-muted'>
            Enter at least two characters.
          </p>
        ) : null}
      </div>

      {search.isError ? (
        <Notice title='OpenLibrary unavailable' tone='error'>
          {(search.error as Error).message}
        </Notice>
      ) : null}

      {search.isLoading ? <OpenLibrarySkeleton /> : null}

      {!search.isLoading && !search.data?.length && query.trim().length >= 2 ? (
        <EmptyState
          action={
            <LinkButton
              href='/add/manual'
              icon={<PlusIcon />}
              variant='primary'>
              Add Manually
            </LinkButton>
          }
          description='No matching metadata came back. Add the book manually and upload a local cover if needed.'
          title='NO MATCHES_'
        />
      ) : null}

      {search.data?.length ? (
        <div className='grid gap-3'>
          {search.data.map((candidate) => (
            <article
              className='grid grid-cols-[74px_1fr] gap-4 border border-line bg-white p-3 sm:grid-cols-[96px_1fr_auto]'
              key={`${candidate.key}-${candidate.isbn ?? candidate.title}`}>
              <BookCover src={candidate.coverUrl} title={candidate.title} />
              <div className='min-w-0'>
                <h2 className='pixel-regular truncate text-sm text-ink'>
                  {candidate.title}
                </h2>
                <p className='mt-1 text-sm text-muted'>
                  {candidate.authors.join(", ")}
                </p>
                <dl className='mt-4 grid grid-cols-2 gap-3 text-xs text-muted sm:grid-cols-4'>
                  <div>
                    <dt className='pixel-regular text-[10px] text-ink'>Year</dt>
                    <dd>{candidate.publishedYear ?? "Unknown"}</dd>
                  </div>
                  <div>
                    <dt className='pixel-regular text-[10px] text-ink'>
                      Genre
                    </dt>
                    <dd className='truncate'>
                      {candidate.genre ?? "Unsorted"}
                    </dd>
                  </div>
                  <div>
                    <dt className='pixel-regular text-[10px] text-ink'>
                      Language
                    </dt>
                    <dd>{candidate.language ?? "Unknown"}</dd>
                  </div>
                  <div>
                    <dt className='pixel-regular text-[10px] text-ink'>ISBN</dt>
                    <dd className='truncate'>{candidate.isbn ?? "None"}</dd>
                  </div>
                </dl>
              </div>
              <div className='col-span-2 flex items-end justify-end sm:col-span-1'>
                <Button
                  disabled={
                    createBook.isPending && selectedKey === candidate.key
                  }
                  onClick={() => void importCandidate(candidate)}
                  variant='primary'>
                  {createBook.isPending && selectedKey === candidate.key
                    ? "Importing"
                    : "Select"}
                </Button>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function OpenLibrarySkeleton() {
  return (
    <div className='grid gap-3'>
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          className='grid grid-cols-[74px_1fr] gap-4 border border-line bg-white p-3'
          key={index}>
          <Skeleton className='aspect-[2/3]' />
          <div className='space-y-3'>
            <Skeleton className='h-5 w-3/4' />
            <Skeleton className='h-4 w-1/2' />
            <Skeleton className='h-16 w-full' />
          </div>
        </div>
      ))}
    </div>
  );
}
