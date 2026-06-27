import type { Metadata } from "next";
import { PageHeading } from "@/components/app/page-heading";
import { BookForm } from "@/components/book/book-form";

export const metadata: Metadata = {
  title: "Manual Add"
};

export default function ManualAddPage() {
  return (
    <>
      <PageHeading
        description="Add a book without external metadata. You can upload a local cover image when no OpenLibrary cover exists."
        eyebrow="Manual entry"
        title="ADD BOOK_"
      />
      <BookForm mode="create" />
    </>
  );
}
