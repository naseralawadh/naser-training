import "server-only";
import { cacheLife } from "next/cache";
import type { Book } from "./books";

const API = "https://www.googleapis.com/books/v1/volumes";

interface Volume {
  id: string;
  volumeInfo?: {
    title?: string;
    authors?: string[];
    publishedDate?: string;
    imageLinks?: { thumbnail?: string };
  };
}

/** The key stays on the server and travels in a header, so it never shows in a URL. */
export async function searchBooks(query: string): Promise<Book[]> {
  "use cache";
  cacheLife("days");
  const params = new URLSearchParams({ q: query, maxResults: "6", printType: "books" });
  const response = await fetch(`${API}?${params}`, {
    headers: { "X-goog-api-key": process.env.GOOGLE_BOOKS_API_KEY ?? "" },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Google Books answered ${response.status}`);
  const { items = [] } = (await response.json()) as { items?: Volume[] };
  return items.flatMap(({ id, volumeInfo: info }) =>
    info?.title
      ? [{
          id,
          title: info.title,
          authors: info.authors ?? [],
          year: info.publishedDate?.slice(0, 4) ?? "",
          cover: info.imageLinks?.thumbnail?.replace(/^http:/, "https:") ?? null,
          link: `https://books.google.com/books?id=${encodeURIComponent(id)}`,
        }]
      : [],
  );
}
