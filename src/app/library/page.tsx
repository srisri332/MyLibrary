import type { Metadata } from "next";
import { LibraryPage } from "@/components/app/library-page";

export const metadata: Metadata = {
  title: "Library"
};

export default function Library() {
  return <LibraryPage />;
}
