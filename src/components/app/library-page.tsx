"use client";

import { useState } from "react";
import { BookList } from "@/components/book/book-list";
import { BookListSkeleton } from "@/components/book/book-list-skeleton";
import { FiltersPanel } from "@/components/book/filters-panel";
import { PageHeading } from "@/components/app/page-heading";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { LinkButton } from "@/components/ui/link-button";
import { Notice } from "@/components/ui/notice";
import {
  DownloadIcon,
  FilterIcon,
  PlusIcon,
  SearchIcon,
} from "@/components/ui/icons";
import { filterBooks } from "@/features/books/filter";
import { useBooks } from "@/features/books/queries";
import { downloadGoodreadsCsv } from "@/lib/goodreads";
import { useLibraryViewStore } from "@/stores/library-view-store";

export function LibraryPage() {
  const books = useBooks();
  const { query, setQuery, filters, sort, view, setView } =
    useLibraryViewStore();
  const [showFilters, setShowFilters] = useState(false);

  if (books.isLoading) {
    return (
      <>
        <PageHeading eyebrow='All books' title='LIBRARY_' />
        <BookListSkeleton />
      </>
    );
  }

  if (books.isError) {
    return (
      <Notice title='Could not load books' tone='error'>
        {(books.error as Error).message}
      </Notice>
    );
  }

  const allBooks = books.data ?? [];
  const visibleBooks = filterBooks(allBooks, query, filters, sort);

  return (
    <>
      <PageHeading
        action={
          <>
            <Button
              icon={<DownloadIcon />}
              onClick={() => downloadGoodreadsCsv(allBooks)}
              variant='secondary'>
              Export CSV
            </Button>
            <LinkButton href='/search' icon={<PlusIcon />} variant='primary'>
              Add Book
            </LinkButton>
          </>
        }
        description='Search instantly, filter by ownership or metadata, and sort the whole collection.'
        eyebrow='All books'
        title='LIBRARY_'
      />

      {allBooks.length ? (
        <div className='grid gap-5 lg:grid-cols-[280px_1fr]'>
          <div className={showFilters ? "block" : "hidden lg:block"}>
            <FiltersPanel books={allBooks} />
          </div>

          <section className='min-w-0'>
            <div className='mb-4 border border-line bg-white p-3'>
              <div className='flex flex-col gap-3 sm:flex-row'>
                <div className='relative flex-1'>
                  <SearchIcon className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink' />
                  <Input
                    aria-label='Search your books'
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder='Search your books...'
                    value={query}
                  />
                </div>
                <div className='flex gap-2'>
                  <Button
                    className='lg:hidden'
                    icon={<FilterIcon />}
                    onClick={() => setShowFilters((current) => !current)}
                    variant='secondary'>
                    Filters
                  </Button>
                  <Button
                    onClick={() => setView(view === "grid" ? "list" : "grid")}
                    variant='secondary'>
                    {view === "grid" ? "List" : "Grid"}
                  </Button>
                </div>
              </div>
              <p className='mt-3 text-xs text-muted'>
                Showing {visibleBooks.length} of {allBooks.length} books.
              </p>
            </div>

            <BookList books={visibleBooks} view={view} />
          </section>
        </div>
      ) : (
        <EmptyState
          action={
            <LinkButton href='/search' icon={<PlusIcon />} variant='primary'>
              Add First Book
            </LinkButton>
          }
          description='Start by searching OpenLibrary or add a book manually with your own cover image.'
          title='EMPTY LIBRARY_'
        />
      )}
    </>
  );
}
