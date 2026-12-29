import "server-only";
import { type CaseFacts, type CaseRule, caseRules } from "@/data/caseRules";
import { guide } from "@/data/guide";
import { articleFor, documentFor, normalize, search } from "./search";
import type { CaseReport, Lang } from "./types";

const NUMBER_WORDS: Record<string, number> = {
  واحد: 1, ثلاثه: 3, ثلاث: 3, اربعه: 4, اربع: 4, خمسه: 5, خمس: 5, سته: 6, ست: 6, سبعه: 7, سبع: 7, ثمانيه: 8, ثماني: 8,
  تسعه: 9, تسع: 9, عشره: 10, عشر: 10, عشرين: 20, عشرون: 20, ثلاثين: 30, ثلاثون: 30, "خمسه عشر": 15, "خمس عشره": 15,
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30,
};
const UNITS = {
  days: { one: "يومين", names: "يوم|يوما|ايام|day|days" },
  months: { one: "شهرين", names: "شهر|شهرا|شهور|اشهر|month|months" },
  years: { one: "سنتين", names: "سنه|سنوات|سنين|عام|عاما|اعوام|year|years" },
} as const;
type Unit = keyof typeof UNITS;

const numberPattern = Object.keys(NUMBER_WORDS).sort((a, b) => b.length - a.length).join("|");

function amounts(text: string, unit: Unit) {
  const { one, names } = UNITS[unit];
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(?:(\\d{1,4}|${numberPattern}) (?:${names})|(${one}))(?!\\p{L})`, "gu");
  return [...text.matchAll(pattern)].map((m) => (m[2] ? 2 : (NUMBER_WORDS[m[1]] ?? Number(m[1]))));
}

/** Words whose meaning flips after "not": "لم يحل إلى التحقيق" is not a case about an investigation. */
const NEGATABLE = /^(?:ال)?(?:تحقيق|موقوف|وقف|ايقاف|اوقف|investigat|suspen)/;
const NEGATED = "(?<!(?<!\\p{L})[وف]?(?:لم|لا|ليس|ليست|غير|بدون|دون|بلا|not|never|without|no) (?:\\p{L}+ ){0,2})";

/** Matches at the start of a word, after joined letters such as و and ال. */
function contains(text: string, word: string) {
  const plain = normalize(word);
  const negated = NEGATABLE.test(plain) ? NEGATED : "";
  return new RegExp(`(?<!\\p{L})${negated}[وفبلك]{0,2}(?:ال)?${plain}`, "u").test(text);
}

/** Uses a number only when it is clear which part of the case it belongs to. */
function pick(clauses: string[], keywords: string[], unit: Unit) {
  const all = amounts(clauses.join(" "), unit);
  if (all.length <= 1) return all[0] ?? null;
  const near = clauses.filter((c) => keywords.some((k) => contains(c, k))).flatMap((c) => amounts(c, unit));
  return near.length === 1 ? near[0] : null;
}

function applies(rule: CaseRule, text: string) {
  return rule.when.every((group) => group.some((w) => contains(text, w))) && !rule.unless?.some((w) => contains(text, w));
}

export function analyseCase(input: string, lang: Lang): CaseReport {
  const clauses = input.split(/[.،,؛;:\n!؟?]+/).map(normalize).filter(Boolean);
  const text = clauses.join(" ");
  const separate = /غير متصل|متفرق|منفصل|separate|not in a row/.test(text);
  const inRow = !separate && /متصل|متتال|متواصل|in a row|consecutive/.test(text);

  const findings = caseRules.filter((rule) => applies(rule, text)).map((rule) => {
    const keywords = rule.when.flat();
    const facts: CaseFacts = {
      days: pick(clauses, keywords, "days"),
      months: pick(clauses, keywords, "months"),
      years: pick(clauses, keywords, "years"),
      inRow,
      separate,
      has: (...words) => words.some((w) => contains(text, w)),
    };
    const outcome = rule.outcome?.(facts) ?? null;
    return {
      id: rule.id,
      title: rule.title[lang],
      rule: (rule.rule ?? guide.find((g) => g.id === rule.guide)!.answer)[lang],
      outcome: outcome && { tone: outcome.tone, text: outcome.text[lang] },
      articles: rule.refs.map(articleFor),
      documents: (rule.documents ?? []).map(documentFor),
    };
  });
  findings.sort((a, b) => Number(Boolean(b.outcome)) - Number(Boolean(a.outcome)));

  const near = findings.length ? null : search(input, "articles");
  return { findings, related: near && !near.partial ? near.articles.slice(0, 3) : [] };
}
