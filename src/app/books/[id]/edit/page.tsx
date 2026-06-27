import type { Metadata } from "next";
import { EditBookPage } from "@/components/book/edit-book-page";

export const metadata: Metadata = {
  title: "Edit Book"
};

export default async function EditBookRoute({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <EditBookPage id={id} />;
}
