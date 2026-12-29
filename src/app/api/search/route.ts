import type { NextRequest } from "next/server";
import { search } from "@/lib/search";
import type { SearchFilter } from "@/lib/types";

const FILTERS: SearchFilter[] = ["all", "articles", "decisions", "circulars", "amendments", "documents"];

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const query = (params.get("q") ?? "").slice(0, 200);
  const filter = FILTERS.find((f) => f === params.get("filter")) ?? "all";
  return Response.json(search(query, filter));
}
