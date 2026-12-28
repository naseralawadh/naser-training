export interface Book {
  id: string;
  title: string;
  authors: string[];
  year: string;
  cover: string | null;
  link: string;
}

export type BooksProblem = "no-key" | "unavailable";
export type BooksResponse = { books: Book[] } | { problem: BooksProblem };
