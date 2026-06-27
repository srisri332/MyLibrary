"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BookCover } from "./book-cover";
import type { Book, BookFormValues, OwnershipStatus } from "@/features/books/types";
import { useCreateBook, useUpdateBook } from "@/features/books/queries";
import { UploadIcon } from "@/components/ui/icons";

type BookFormProps = {
  mode: "create" | "edit";
  book?: Book;
};

type FormState = {
  title: string;
  subtitle: string;
  authors: string;
  description: string;
  isbn: string;
  openLibraryKey: string;
  coverUrl: string;
  coverFile?: File;
  genre: string;
  language: string;
  publisher: string;
  publishedYear: string;
  pageCount: string;
  location: string;
  notes: string;
  ownership: OwnershipStatus;
  favorite: boolean;
  source: "manual" | "openlibrary";
};

export function BookForm({ mode, book }: BookFormProps) {
  const router = useRouter();
  const createBook = useCreateBook();
  const updateBook = useUpdateBook();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(() => ({
    title: book?.title ?? "",
    subtitle: book?.subtitle ?? "",
    authors: book?.authors.join(", ") ?? "",
    description: book?.description ?? "",
    isbn: book?.isbn ?? "",
    openLibraryKey: book?.openLibraryKey ?? "",
    coverUrl: book?.coverUrl ?? "",
    genre: book?.genre ?? "",
    language: book?.language ?? "English",
    publisher: book?.publisher ?? "",
    publishedYear: book?.publishedYear ?? "",
    pageCount: book?.pageCount ? String(book.pageCount) : "",
    location: book?.location ?? "",
    notes: book?.notes ?? "",
    ownership: book?.ownership ?? "owned",
    favorite: book?.favorite ?? false,
    source: book?.source ?? "manual"
  }));

  const coverPreview = useMemo(() => {
    if (!form.coverFile) return form.coverUrl;
    return URL.createObjectURL(form.coverFile);
  }, [form.coverFile, form.coverUrl]);

  const pending = createBook.isPending || updateBook.isPending;

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const values = toBookFormValues(form);
    if (!values.title.trim()) {
      setError("Title is required.");
      return;
    }
    if (!values.authors.length) {
      setError("Add at least one author.");
      return;
    }

    try {
      if (mode === "create") {
        const created = await createBook.mutateAsync(values);
        router.push(`/books/${created.id}`);
      } else if (book) {
        const updated = await updateBook.mutateAsync({ id: book.id, values });
        router.push(`/books/${updated.id}`);
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save this book.");
    }
  }

  return (
    <form className="grid gap-6 lg:grid-cols-[260px_1fr]" onSubmit={handleSubmit}>
      <section className="space-y-4">
        <BookCover className="mx-auto w-full max-w-64" src={coverPreview} title={form.title || "New book"} />
        <Field hint="JPG, PNG, or WebP" label="Cover upload">
          <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed border-line bg-white px-4 text-center text-sm text-muted hover:border-accent hover:text-accent">
            <UploadIcon />
            <span>{form.coverFile ? form.coverFile.name : "Choose local cover"}</span>
            <input
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) update("coverFile", file);
              }}
              type="file"
            />
          </label>
        </Field>
        <Field label="Cover URL">
          <Input
            onChange={(event) => update("coverUrl", event.target.value)}
            placeholder="https://covers.openlibrary.org/..."
            value={form.coverUrl}
          />
        </Field>
      </section>

      <section className="border border-line bg-white p-4 sm:p-6">
        <div className="grid gap-5 md:grid-cols-2">
          <Field className="md:col-span-2" label="Title">
            <Input
              autoComplete="off"
              onChange={(event) => update("title", event.target.value)}
              placeholder="Enter title"
              value={form.title}
            />
          </Field>

          <Field className="md:col-span-2" label="Subtitle">
            <Input
              onChange={(event) => update("subtitle", event.target.value)}
              placeholder="Optional subtitle"
              value={form.subtitle}
            />
          </Field>

          <Field className="md:col-span-2" hint="Separate names with commas" label="Authors">
            <Input
              onChange={(event) => update("authors", event.target.value)}
              placeholder="Frank Herbert"
              value={form.authors}
            />
          </Field>

          <Field label="Genre">
            <Input
              onChange={(event) => update("genre", event.target.value)}
              placeholder="Science Fiction"
              value={form.genre}
            />
          </Field>

          <Field label="Language">
            <Input
              onChange={(event) => update("language", event.target.value)}
              placeholder="English"
              value={form.language}
            />
          </Field>

          <Field label="Published year">
            <Input
              inputMode="numeric"
              onChange={(event) => update("publishedYear", event.target.value)}
              placeholder="1965"
              value={form.publishedYear}
            />
          </Field>

          <Field label="Page count">
            <Input
              inputMode="numeric"
              onChange={(event) => update("pageCount", event.target.value)}
              placeholder="412"
              value={form.pageCount}
            />
          </Field>

          <Field label="Publisher">
            <Input
              onChange={(event) => update("publisher", event.target.value)}
              placeholder="Publisher"
              value={form.publisher}
            />
          </Field>

          <Field label="ISBN">
            <Input
              onChange={(event) => update("isbn", event.target.value)}
              placeholder="0441013597"
              value={form.isbn}
            />
          </Field>

          <Field label="Ownership">
            <Select
              onChange={(event) => update("ownership", event.target.value as OwnershipStatus)}
              value={form.ownership}
            >
              <option value="owned">Owned</option>
              <option value="not-owned">Not owned</option>
            </Select>
          </Field>

          <Field label="Shelf location">
            <Input
              onChange={(event) => update("location", event.target.value)}
              placeholder="Living room"
              value={form.location}
            />
          </Field>

          <Field className="md:col-span-2" label="Description">
            <Textarea
              onChange={(event) => update("description", event.target.value)}
              placeholder="What is this book about?"
              value={form.description}
            />
          </Field>

          <Field className="md:col-span-2" label="Notes">
            <Textarea
              onChange={(event) => update("notes", event.target.value)}
              placeholder="Family notes, reading status, lending history..."
              value={form.notes}
            />
          </Field>

          <Field label="OpenLibrary key">
            <Input
              onChange={(event) => update("openLibraryKey", event.target.value)}
              placeholder="/works/OL893415W"
              value={form.openLibraryKey}
            />
          </Field>

          <Field label="Source">
            <Select
              onChange={(event) => update("source", event.target.value as FormState["source"])}
              value={form.source}
            >
              <option value="manual">Manual</option>
              <option value="openlibrary">OpenLibrary</option>
            </Select>
          </Field>
        </div>

        <label className="mt-5 flex items-center gap-3 text-sm">
          <input
            checked={form.favorite}
            className="h-4 w-4 border-line text-accent focus:ring-accent"
            onChange={(event) => update("favorite", event.target.checked)}
            type="checkbox"
          />
          Mark as favorite
        </label>

        {error ? <p className="mt-5 border border-red-600 bg-white p-3 text-sm text-red-600">{error}</p> : null}

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-line pt-5">
          <Button onClick={() => router.back()} type="button" variant="secondary">
            Cancel
          </Button>
          <Button disabled={pending} type="submit" variant="primary">
            {pending ? "Saving" : mode === "create" ? "Add Book" : "Save Changes"}
          </Button>
        </div>
      </section>
    </form>
  );
}

function toBookFormValues(form: FormState): BookFormValues {
  const pageCount = Number.parseInt(form.pageCount, 10);

  return {
    title: form.title.trim(),
    subtitle: emptyToUndefined(form.subtitle),
    authors: form.authors
      .split(",")
      .map((author) => author.trim())
      .filter(Boolean),
    description: emptyToUndefined(form.description),
    isbn: emptyToUndefined(form.isbn),
    openLibraryKey: emptyToUndefined(form.openLibraryKey),
    coverUrl: emptyToUndefined(form.coverUrl),
    coverFile: form.coverFile,
    genre: emptyToUndefined(form.genre),
    language: emptyToUndefined(form.language),
    publisher: emptyToUndefined(form.publisher),
    publishedYear: emptyToUndefined(form.publishedYear),
    pageCount: Number.isFinite(pageCount) ? pageCount : undefined,
    location: emptyToUndefined(form.location),
    notes: emptyToUndefined(form.notes),
    ownership: form.ownership,
    favorite: form.favorite,
    source: form.source
  };
}

function emptyToUndefined(value: string): string | undefined {
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}
