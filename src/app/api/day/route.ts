import type { NextRequest } from "next/server";
import { getDay } from "@/lib/aladhan";
import { isDate } from "@/lib/day";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date") ?? "";
  if (!isDate(date)) return Response.json({ error: "invalid date" }, { status: 400 });
  try {
    return Response.json(await getDay(date));
  } catch {
    return Response.json({ error: "unavailable" }, { status: 502 });
  }
}
