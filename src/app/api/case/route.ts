import { analyseCase } from "@/lib/cases";

/** POST, so the case text never appears in a URL. Nothing is stored. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { text?: unknown; lang?: unknown } | null;
  if (typeof body?.text !== "string" || !body.text.trim()) return Response.json({ error: "text" }, { status: 400 });
  return Response.json(analyseCase(body.text.slice(0, 600), body.lang === "en" ? "en" : "ar"));
}
