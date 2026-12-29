import "server-only";
import articlesJson from "@/data/articles.json";
import decisionsJson from "@/data/decisions.json";
import documentsJson from "@/data/documents.json";
import { updateFor, updates } from "@/data/updates";
import type { Article, Decision, Instrument, OfficialDoc, SearchFilter, SearchResponse } from "./types";

const articles = articlesJson as Article[];
const decisions = decisionsJson as Decision[];
const documents = documentsJson as OfficialDoc[];

export function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[\u064b-\u0652\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/[^\p{L}\p{N}/]+/gu, " ")
    .trim();
}

const STOP = new Set(
  normalize(
    "في من على عن الى ما ماذا هي هو هل كم كيف متى اين او و ثم مع لي انا اريد رقم لسنة سنة عام بشأن شأن قرار قرارات تعميم تعاميم قانون القانون نظام مرسوم المرسوم المدنية الخدمة مجلس ديوان مادة المادة the a an of for in on to and or is are what how when my me i do does can about number no year decision circular law regulation article decree civil service",
  ).split(" "),
);

/** Question words that say little on their own. Ignored when a stronger word is present. */
const FILLER = new Set(
  normalize(
    "شروط شرط يجوز يمكن ممكن استطيع اقدر جهة الجهة اخرى حكومية طلب اطلب احصل موظف الموظف موظفين احكام قواعد ينزل تكون يكون take get another other conditions rules employee staff request apply want need",
  ).split(" "),
);

/** English search words, matched to the wording used in the Arabic texts. */
const GLOSSARY: Record<string, string> = {
  probation: "تجربه", leave: "اجاز", leaves: "اجاز", vacation: "اجاز", annual: "دوري", sick: "مرضي",
  emergency: "طاري", maternity: "وضع", hajj: "حج", resignation: "استقال", resign: "استقال",
  promotion: "ترقي", salary: "مرتب", pay: "مرتب", transfer: "نقل", secondment: "ندب", loan: "اعار",
  evaluation: "تقييم", appraisal: "تقييم", performance: "تقييم", discipline: "تاديب", penalty: "عقوب",
  penalties: "عقوب", dismissal: "فصل", termination: "انتهاء", allowance: "بدل", allowances: "بدل",
  bonus: "مكاف", retirement: "تقاعد", training: "تدريب", appointment: "تعيين", hiring: "تعيين",
  attendance: "دوام", hours: "ساعات", holiday: "عطل", holidays: "عطل", grievance: "تظلم",
  scholarship: "بعث", insurance: "تامين", security: "تامين", social: "اجتماعي", pension: "معاش", bereavement: "وفاه", gazette: "الكويت اليوم", contract: "عقد", investigation: "تحقيق", duties: "يجب", supervisory: "اشرافي",
};
const SYNONYMS: Record<string, string> = { راتب: "مرتب", رواتب: "مرتب", معاش: "مرتب", امومه: "وضع", بصمه: "بصم", اترقي: "ترقي", ترقيتي: "ترقي" };

function stem(word: string) {
  let w = word;
  if (w.length > 4) w = w.replace(/^(?:وال|بال|فال|كال|لل|ال)/, "");
  if (w.length > 4) w = w.replace(/(?:ات|ين|ون|ه)$/, "");
  // "my" ending, as in نقلي. The word دوري (periodic) is not one of these.
  if (w === word && w.length > 3 && w !== "دوري") w = w.replace(/ي$/, "");
  return SYNONYMS[word] ?? SYNONYMS[w] ?? w;
}

function terms(query: string) {
  const words = normalize(query)
    .split(/[\s/]+/)
    .filter((w) => w.length > 1 && !STOP.has(w) && !/^\d+$/.test(w));
  const strong = words.filter((w) => !FILLER.has(w));
  return (strong.length ? strong : words).map((w) => GLOSSARY[w] ?? stem(w));
}

const articleIndex = articles.map((item) => ({
  item,
  head: normalize(`${item.section} ${item.note}`),
  body: normalize(`${item.text.join(" ")} ${updateFor(item.doc, item.no)?.text.ar ?? ""}`),
}));
const documentIndex = documents.map((item) => ({ item, body: normalize(`${item.title} ${item.gazette ? "الكويت اليوم الجريدة الرسمية" : ""}`) }));
const decisionIndex = decisions.map((item) => ({ item, body: normalize(item.title) }));

/** Laws and decrees named in the official amendment notes, with the articles they changed. */
const instruments: Instrument[] = (() => {
  const found = new Map<string, Instrument>();
  for (const { doc, no, note } of articles) {
    for (const m of note.matchAll(/(المرسوم بقانون|القانون|قانون|المرسوم|مرسوم) رقم \(?(\d+)\)? لسنة (\d{4})/g)) {
      const kind = m[1] === "المرسوم بقانون" ? "مرسوم بقانون" : m[1].endsWith("قانون") ? "قانون" : "مرسوم";
      const key = `${kind}-${m[2]}-${m[3]}`;
      const entry = found.get(key) ?? { kind, n: m[2], y: Number(m[3]), articles: [] };
      entry.articles.push({ doc, no });
      found.set(key, entry);
    }
  }
  for (const { doc, no, decree, href } of updates) {
    if (decree) found.set(`${decree.kind}-${decree.n}-${decree.y}`, { ...decree, href, articles: [{ doc, no }] });
  }
  return [...found.values()].sort((a, b) => b.y - a.y);
})();

const AMENDS = /تعديل|استبدال|الغاء|اضافه|يعدل|المعدل/;
const firstNumber = (n: string) => n.split("/")[0];
const LIMIT = 40;

export function search(query: string, filter: SearchFilter): SearchResponse {
  const q = normalize(query);
  const words = terms(query);
  const articleNo = q.match(/(?:ماده|الماده|article)\s+(\d+)/)?.[1];
  const pair = q.match(/(\d{1,4})\s*(?:\/|لسنه|سنه|of|year)\s*(\d{4})/);
  const rest = articleNo ? [] : [...q.matchAll(/\d+/g)].map((m) => m[0]);
  const year = pair?.[2] ?? rest.find((n) => /^(19|20)\d\d$/.test(n));
  const number = pair?.[1] ?? rest.find((n) => n !== year);
  const wantsNumber = Boolean(number || year);
  const doc = /نظام|regulation/.test(q) ? "reg" : /قانون|law/.test(q) ? "law" : null;

  const hits = (text: string) => words.filter((w) => text.includes(w)).length;
  const run = (needed: number) => {
    const a = articleIndex
      .map((entry) => {
        const { item, head, body } = entry;
        if (articleNo) {
          const ok = item.no.split(" ")[0] === articleNo && (!doc || item.doc === doc);
          return { item, score: ok ? 1 : 0 };
        }
        if (wantsNumber || !words.length) return { item, score: 0 };
        const count = hits(`${head} ${body}`);
        const density = words.reduce((sum, w) => sum + body.split(w).length - 1, 0);
        return { item, score: count >= needed ? count * 100 + hits(head) * 5 + Math.min(density, 9) : 0 };
      })
      .filter((r) => r.score > 0)
      .sort((x, y) => y.score - x.score)
      .map((r) => r.item);

    const d = articleNo
      ? []
      : decisionIndex
          .filter(({ item }) => (!year || item.y === Number(year)) && (!number || firstNumber(item.n) === number))
          .map(({ item, body }) => ({ item, score: words.length ? hits(body) : wantsNumber ? 1 : 0 }))
          .filter((r) => r.score > 0 && (!words.length || r.score >= needed))
          .sort((x, y) => y.score - x.score || y.item.y - x.item.y || Number(y.item.t === "D") - Number(x.item.t === "D"))
          .map((r) => r.item);

    const f = articleNo
      ? []
      : documentIndex
          .filter(({ item }) => (!year || item.y === Number(year)) && (!number || (item.n && firstNumber(item.n) === number)))
          .map(({ item, body }) => ({ item, score: words.length ? hits(body) : wantsNumber ? 1 : 0 }))
          .filter((r) => r.score > 0 && (!words.length || r.score >= needed))
          .sort((x, y) => y.score - x.score || (y.item.y ?? 0) - (x.item.y ?? 0))
          .map((r) => r.item);
    return { a, d, f };
  };

  let result = run(words.length || 1);
  let partial = false;
  if (!result.a.length && !result.d.length && !result.f.length && words.length > 1) {
    result = run(1);
    partial = result.a.length + result.d.length + result.f.length > 0;
  }

  let { a, d, f } = result;
  let i = wantsNumber
    ? instruments.filter((x) => (!year || x.y === Number(year)) && (!number || x.n === number))
    : filter === "amendments" && !words.length && !articleNo
      ? instruments
      : [];

  if (filter === "documents") {
    [a, d, i] = [[], [], []];
    if (!q) f = [...documents].sort((x, y) => (y.y ?? 0) - (x.y ?? 0));
  }
  if (filter === "articles") [d, i, f] = [[], [], []];
  if (filter === "decisions") [a, d, i, f] = [[], d.filter((x) => x.t === "D"), [], f.filter((x) => x.kind === "D")];
  if (filter === "circulars") [a, d, i, f] = [[], d.filter((x) => x.t === "C"), [], f.filter((x) => x.kind === "C")];
  if (filter === "amendments") {
    a = a.filter((x) => x.note || updateFor(x.doc, x.no));
    d = d.filter((x) => AMENDS.test(normalize(x.title)));
    f = f.filter((x) => AMENDS.test(normalize(x.title)));
  }

  return {
    articles: a.slice(0, LIMIT),
    decisions: d.slice(0, LIMIT),
    instruments: i.slice(0, LIMIT),
    documents: filter === "documents" ? f : f.slice(0, LIMIT),
    totals: { articles: a.length, decisions: d.length, instruments: i.length, documents: f.length },
    partial,
  };
}

export function articleFor({ doc, no }: Pick<Article, "doc" | "no">) {
  const article = articles.find((a) => a.doc === doc && a.no === no);
  if (!article) throw new Error(`Unknown article ${doc} ${no}`);
  return article;
}

export function documentFor(id: string) {
  const document = documents.find((d) => d.id === id);
  if (!document) throw new Error(`Unknown document ${id}`);
  return document;
}
