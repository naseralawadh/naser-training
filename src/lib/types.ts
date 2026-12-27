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

export interface Employee {
  id: string;
  name: Text;
  civilId: string;
  department: Text;
  startDate: string; // YYYY-MM-DD
  evaluations: Partial<Record<PeriodNo, Evaluation>>;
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
}

export type SearchFilter = "all" | "articles" | "decisions" | "circulars" | "amendments";

export interface SearchResponse {
  articles: Article[];
  decisions: Decision[];
  instruments: Instrument[];
  totals: { articles: number; decisions: number; instruments: number };
  partial: boolean;
}
