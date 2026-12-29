import type { Article, Text } from "@/lib/types";

/** Changes made after the saved text of the Law and Regulation (March 2023). Official sources only. */
export interface ArticleUpdate {
  doc: Article["doc"];
  no: string;
  /** "approved" means the Cabinet agreed, but we have not seen the published decree. */
  status: "inForce" | "approved";
  date: string; // YYYY-MM-DD
  decree?: { kind: string; n: string; y: number };
  /** Paragraphs of the saved text that no longer apply, counted from 0. */
  repealed: number[];
  text: Text;
  href: string;
}

export const updates: ArticleUpdate[] = [
  {
    doc: "reg",
    no: "41",
    status: "inForce",
    date: "2025-04-06",
    decree: { kind: "مرسوم", n: "63", y: 2025 },
    repealed: [1],
    text: {
      ar: "ألغى المرسوم رقم 63 لسنة 2025 الفقرة الخاصة بصرف البدل النقدي من رصيد الإجازات الدورية أثناء الخدمة. ويبقى البدل عند انتهاء الخدمة.",
      en: "Decree 63 of 2025 repealed the paragraph on cashing in annual leave while still in service. The payment at the end of service remains.",
    },
    href: "https://www.kuna.net.kw/ArticleDetails.aspx?id=3225040&Language=ar",
  },
  {
    doc: "reg",
    no: "45",
    status: "approved",
    date: "2025-04-22",
    repealed: [],
    text: {
      ar: "وافق مجلس الوزراء على نص جديد لهذه المادة: إجازة لمرافقة المريض في الخارج حتى سنة بمرتب كامل، ولا تخصم من رصيد الإجازات الدورية، ويجوز مدها ستة أشهر بدون مرتب. لم نجد المرسوم المنشور في مصدر رسمي متاح، فتأكد من شؤون الموظفين.",
      en: "The Cabinet approved a new text for this article: up to one year of fully paid leave to accompany a patient abroad, not taken from annual leave, with a possible six unpaid months more. We did not find the published decree in an open official source, so check with your HR department.",
    },
    href: "https://www.kuna.net.kw/ArticleDetails.aspx?id=3227143&language=ar",
  },
];

export const updateFor = (doc: Article["doc"], no: string) => updates.find((u) => u.doc === doc && u.no === no);
