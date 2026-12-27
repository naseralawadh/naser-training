import { type ArticleRef, type GuideEntry, guide } from "@/data/guide";
import type { SearchResponse } from "./types";

export type Reply =
  | { kind: "entry"; entry: GuideEntry }
  | { kind: "articles"; refs: ArticleRef[] }
  | { kind: "unknown" };

const plain = (s: string) =>
  s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه").replace(/ؤ/g, "و").replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();

/** Longer keyword matches win, so "sick leave" beats "leave". */
export function matchGuide(question: string): GuideEntry | null {
  const q = ` ${plain(question)} `;
  let best: GuideEntry | null = null;
  let bestScore = 0;
  for (const entry of guide) {
    const exact = [entry.question.ar, entry.question.en].some((x) => plain(x) === q.trim());
    const score = exact
      ? Infinity
      : entry.keywords.reduce((sum, word) => {
          const k = plain(word);
          const found = /^[a-z ']+$/.test(k) ? q.includes(` ${k} `) : q.includes(k);
          return found ? sum + k.length : sum;
        }, 0);
    if (score > bestScore) [best, bestScore] = [entry, score];
  }
  return best;
}

/** Answers from the guide, then from the official texts, and otherwise says it doesn't know. */
export async function answer(question: string): Promise<Reply> {
  const entry = matchGuide(question);
  if (entry) return { kind: "entry", entry };
  try {
    const response = await fetch(`/api/search?${new URLSearchParams({ q: question, filter: "articles" })}`);
    const data = (await response.json()) as SearchResponse;
    if (data.articles.length && !data.partial) {
      return { kind: "articles", refs: data.articles.slice(0, 3).map(({ doc, no }) => ({ doc, no })) };
    }
  } catch {
    // Treated the same as no answer.
  }
  return { kind: "unknown" };
}
