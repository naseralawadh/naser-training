export type Lang = "ar" | "en";
export type Text = Record<Lang, string>;

export type PeriodNo = 1 | 2 | 3 | 4;
export type Recommendation = "continue" | "improve" | "unfit";

export interface Evaluation {
  scores: Record<string, number>;
  recommendation: Recommendation;
  notes: string;
  savedOn: string;
}

export interface NewShortLeave {
  date: string; // YYYY-MM-DD
  minutes: number;
  reason: string;
}

export type LeaveStatus = "pending" | "approved" | "rejected";

export interface ShortLeave extends NewShortLeave {
  id: string;
  /** Only approved ones count towards the monthly limit. */
  status: LeaveStatus;
}

export interface Employee {
  id: string;
  name: Text;
  civilId: string;
  department: Text;
  startDate: string; // YYYY-MM-DD
  evaluations: Partial<Record<PeriodNo, Evaluation>>;
  shortLeaves: ShortLeave[];
  /** The email the employee signs in with, or empty. */
  email: string;
  /** False when another account added this employee. Only managers see those, and can't change them. */
  mine: boolean;
}

export interface Article {
  doc: "law" | "reg";
  no: string;
  section: string;
  note: string;
  text: string[];
  page: number;
}

export interface Decision {
  n: string;
  y: number;
  t: "D" | "C"; // D = Council decision, C = Commission circular
  title: string;
}

export interface Instrument {
  kind: string;
  n: string;
  y: number;
  articles: { doc: Article["doc"]; no: string }[];
  href?: string;
}

/** A document on a government site, or an entry in the public index of the official gazette. */
export interface OfficialDoc {
  id: string;
  kind: "D" | "C" | "M" | "L" | "R"; // Council decision, Commission circular, Cabinet decision, law book, one agency's own rules
  title: string;
  host: "kpa" | "pifss" | "pafn" | "pahw" | "gazette";
  href: string;
  n?: string;
  y?: number;
  pages?: number;
  gazette?: { issue: string; page: number; date: string };
}

export type SearchFilter = "all" | "articles" | "decisions" | "circulars" | "amendments" | "documents";

export interface SearchResponse {
  articles: Article[];
  decisions: Decision[];
  instruments: Instrument[];
  documents: OfficialDoc[];
  totals: { articles: number; decisions: number; instruments: number; documents: number };
  partial: boolean;
}

export interface CaseFinding {
  id: string;
  title: string;
  rule: string;
  outcome: { tone: "ok" | "gold" | "danger"; text: string } | null;
  articles: Article[];
  documents: OfficialDoc[];
}

export interface CaseReport {
  findings: CaseFinding[];
  /** Articles found by search when no rule fits. */
  related: Article[];
}

/** The email and password stay in Supabase Auth. */
export interface Profile {
  name: string;
  department: string;
  birthDate: string; // YYYY-MM-DD
  phone: string;
}

export interface NewEmployee {
  name: string;
  civilId: string;
  department: string;
  startDate: string;
}

export type SaveProblem = "duplicate" | "failed";
