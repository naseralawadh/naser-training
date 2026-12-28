import type { NextRequest } from "next/server";
import type { BooksResponse } from "@/lib/books";
import { searchBooks } from "@/lib/googleBooks";

const reply = (body: BooksResponse, status = 200) => Response.json(body, { status });

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 200);
  if (!query) return reply({ books: [] });
  if (!process.env.GOOGLE_BOOKS_API_KEY) return reply({ problem: "no-key" }, 503);
  try {
    return reply({ books: await searchBooks(query) });
  } catch {
    return reply({ problem: "unavailable" }, 502);
  }
}
