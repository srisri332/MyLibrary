import type { Metadata } from "next";
import { PageHeading } from "@/components/app/page-heading";
import { OpenLibrarySearch } from "@/components/openlibrary/openlibrary-search";
import { LinkButton } from "@/components/ui/link-button";
import { PlusIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Search"
};

export default function SearchPage() {
  return (
    <>
      <PageHeading
        action={
          <LinkButton href="/add/manual" icon={<PlusIcon />} variant="secondary">
            Manual Add
          </LinkButton>
        }
        description="Find a title in OpenLibrary, import the metadata, then adjust anything before it joins your shelf."
        eyebrow="Add by search"
        title="SEARCH_"
      />
      <OpenLibrarySearch />
    </>
  );
}
