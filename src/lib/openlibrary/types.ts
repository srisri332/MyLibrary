export type OpenLibrarySearchDoc = {
  key: string;
  title: string;
  subtitle?: string;
  author_name?: string[];
  first_publish_year?: number;
  isbn?: string[];
  publisher?: string[];
  language?: string[];
  subject?: string[];
  cover_i?: number;
  edition_key?: string[];
};

export type OpenLibrarySearchResponse = {
  numFound: number;
  start: number;
  docs: OpenLibrarySearchDoc[];
};

export type OpenLibraryBookCandidate = {
  key: string;
  title: string;
  subtitle?: string;
  authors: string[];
  publishedYear?: string;
  isbn?: string;
  publisher?: string;
  language?: string;
  genre?: string;
  coverUrl?: string;
};
