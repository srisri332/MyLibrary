"use client";

import { BookCard } from "@/components/book/book-card";
import { BookListSkeleton } from "@/components/book/book-list-skeleton";
import { PageHeading } from "@/components/app/page-heading";
import { Button } from "@/components/ui/button";
import { LinkButton } from "@/components/ui/link-button";
import { Notice } from "@/components/ui/notice";
import { StatusBlock } from "@/components/ui/status-block";
import { DownloadIcon, PlusIcon, SearchIcon } from "@/components/ui/icons";
import { useBooks } from "@/features/books/queries";
import { getLibraryStats, getRecentlyAdded } from "@/features/books/stats";
import { getStorageMode } from "@/lib/books-repository";
import { downloadGoodreadsCsv } from "@/lib/goodreads";

export function DashboardPage() {
  const books = useBooks();
  const storageMode = getStorageMode();

  if (books.isLoading) {
    return (
      <>
        <PageHeading eyebrow='Book tracker v1.0' title='MY BOOK LIBRARY_' />
        <BookListSkeleton />
      </>
    );
  }

  if (books.isError) {
    return (
      <Notice title='Could not load library' tone='error'>
        {(books.error as Error).message}
      </Notice>
    );
  }

  const data = books.data ?? [];
  const stats = getLibraryStats(data);
  const recent = getRecentlyAdded(data);

  return (
    <>
      <PageHeading
        action={
          <>
            <LinkButton
              href='/search'
              icon={<SearchIcon />}
              variant='secondary'>
              Search
            </LinkButton>
            <Button
              icon={<DownloadIcon />}
              onClick={() => downloadGoodreadsCsv(data)}
              variant='secondary'>
              Export CSV
            </Button>
            <LinkButton
              href='/add/manual'
              icon={<PlusIcon />}
              variant='primary'>
              Add Book
            </LinkButton>
          </>
        }
        description='Track, search, and collect physical books owned by your family.'
        eyebrow='Book tracker v1.0'
        title='MY BOOK LIBRARY_'
      />

      {storageMode === "local" ? (
        <Notice className='mb-5' title='Local fallback active'>
          Supabase is not configured yet, so this browser is using local sample
          data.
        </Notice>
      ) : null}

      <section className='grid gap-3 sm:grid-cols-2 lg:grid-cols-5'>
        <StatusBlock label='Total books' value={stats.total} />
        <StatusBlock label='Owned' value={stats.owned} />
        <StatusBlock label='Not owned' value={stats.notOwned} />
        <StatusBlock label='Genres' value={stats.genres} />
        <StatusBlock label='With notes' value={stats.withNotes} />
      </section>

      <section className='mt-8'>
        <div className='mb-4 flex items-end justify-between border-b border-line pb-3'>
          <div>
            <p className='pixel-regular text-xs text-accent'>Recently added</p>
            <h2 className='pixel-regular mt-1 text-lg text-ink'>
              New on the shelf
            </h2>
          </div>
          <LinkButton href='/library' size='sm' variant='ghost'>
            View All
          </LinkButton>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
          {recent.map((book) => (
            <BookCard book={book} key={book.id} />
          ))}
        </div>
      </section>
    </>
  );
}
