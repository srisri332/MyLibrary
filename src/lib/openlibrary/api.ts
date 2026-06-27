import type {
  OpenLibraryBookCandidate,
  OpenLibrarySearchDoc,
  OpenLibrarySearchResponse
} from "./types";

const endpoint = "https://openlibrary.org/search.json";

export async function searchOpenLibrary(query: string): Promise<OpenLibraryBookCandidate[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const params = new URLSearchParams({
    q: trimmed,
    limit: "12",
    fields: [
      "key",
      "title",
      "subtitle",
      "author_name",
      "first_publish_year",
      "isbn",
      "publisher",
      "language",
      "subject",
      "cover_i",
      "edition_key"
    ].join(",")
  });

  const response = await fetch(`${endpoint}?${params.toString()}`, {
    headers: {
      Accept: "application/json"
    }
  });

  if (!response.ok) {
    throw new Error("OpenLibrary search failed. Try again in a moment.");
  }

  const data = (await response.json()) as OpenLibrarySearchResponse;
  return data.docs.map(mapSearchDoc).filter((book) => book.title);
}

function mapSearchDoc(doc: OpenLibrarySearchDoc): OpenLibraryBookCandidate {
  const isbn = doc.isbn?.find((value) => value.length === 13) ?? doc.isbn?.[0];
  const language = doc.language?.includes("eng")
    ? "English"
    : doc.language?.[0]?.toUpperCase();

  return {
    key: doc.key,
    title: doc.title,
    subtitle: doc.subtitle,
    authors: doc.author_name?.slice(0, 4) ?? ["Unknown"],
    publishedYear: doc.first_publish_year ? String(doc.first_publish_year) : undefined,
    isbn,
    publisher: doc.publisher?.[0],
    language,
    genre: pickGenre(doc.subject),
    coverUrl: doc.cover_i
      ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`
      : isbn
        ? `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`
        : undefined
  };
}

function pickGenre(subjects?: string[]): string | undefined {
  if (!subjects?.length) return undefined;

  const preferred = [
    "Science Fiction",
    "Fantasy",
    "History",
    "Biography",
    "Mystery",
    "Romance",
    "Philosophy",
    "Poetry",
    "Drama",
    "Fiction"
  ];

  const match = preferred.find((genre) =>
    subjects.some((subject) => subject.toLowerCase().includes(genre.toLowerCase()))
  );

  return match ?? subjects[0];
}
