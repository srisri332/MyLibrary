"use client";

import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";
import type { Book, BookFilters, BookSort } from "@/features/books/types";
import { getBookFacets } from "@/features/books/filter";
import { useLibraryViewStore } from "@/stores/library-view-store";

export function FiltersPanel({ books }: { books: Book[] }) {
  const { filters, setFilter, sort, setSort, reset } = useLibraryViewStore();
  const facets = getBookFacets(books);

  return (
    <aside className="border border-line bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="pixel-regular text-sm text-ink">Filters</h2>
        <Button onClick={reset} size="sm" variant="ghost">
          Reset
        </Button>
      </div>

      <div className="grid gap-4">
        <Field label="Ownership">
          <Select
            aria-label="Filter by ownership"
            onChange={(event) =>
              setFilter("ownership", event.target.value as BookFilters["ownership"])
            }
            value={filters.ownership}
          >
            <option value="all">All</option>
            <option value="owned">Owned</option>
            <option value="not-owned">Not owned</option>
          </Select>
        </Field>

        <Field label="Genre">
          <Select
            aria-label="Filter by genre"
            onChange={(event) => setFilter("genre", event.target.value)}
            value={filters.genre}
          >
            <option value="">All</option>
            {facets.genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Language">
          <Select
            aria-label="Filter by language"
            onChange={(event) => setFilter("language", event.target.value)}
            value={filters.language}
          >
            <option value="">All</option>
            {facets.languages.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Sort by">
          <Select
            aria-label="Sort books"
            onChange={(event) => setSort(event.target.value as BookSort)}
            value={sort}
          >
            <option value="recent">Recently added</option>
            <option value="title">Title</option>
            <option value="author">Author</option>
            <option value="year">Publication year</option>
          </Select>
        </Field>
      </div>
    </aside>
  );
}
