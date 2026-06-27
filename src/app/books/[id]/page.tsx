import type { Metadata } from "next";
import { BookDetailsPage } from "@/components/book/book-details-page";

export const metadata: Metadata = {
  title: "Book Details"
};

export default async function BookDetailsRoute({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BookDetailsPage id={id} />;
}
