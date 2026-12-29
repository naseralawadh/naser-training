import type { Text } from "@/lib/types";

/** Made-up cases, ready to try. */
export const sampleCases: { id: string; title: Text; text: Text }[] = [
  {
    id: "s1",
    title: { ar: "غياب في فترة التجربة", en: "Absence during probation" },
    text: {
      ar: "موظف في فترة التجربة غاب 16 يوما متصلة بدون إذن.",
      en: "An employee on probation was absent for 16 days in a row without permission.",
    },
  },
  {
    id: "s2",
    title: { ar: "خصم دون تحقيق", en: "Deduction without investigation" },
    text: {
      ar: "تأخر موظف عن الدوام، فقررت الإدارة خصم 20 يوما من مرتبه بدون تحقيق.",
      en: "An employee arrives late, so the department decides to deduct 20 days of pay without an investigation.",
    },
  },
  {
    id: "s3",
    title: { ar: "إجازة بعد أربعة شهور", en: "Leave after four months" },
    text: {
      ar: "موظفة باشرت العمل منذ 4 شهور وتطلب إجازة دورية.",
      en: "An employee started work 4 months ago and asks for annual leave.",
    },
  },
  {
    id: "s4",
    title: { ar: "استقالة أثناء التحقيق", en: "Resigning under investigation" },
    text: {
      ar: "قدم موظف استقالته وهو محال إلى التحقيق.",
      en: "An employee resigns while under investigation.",
    },
  },
  {
    id: "s5",
    title: { ar: "تقدير ضعيف مرتين", en: "Weak rating twice" },
    text: {
      ar: "حصل موظف على تقدير ضعيف سنتين متتاليتين ويريد التظلم.",
      en: "An employee was rated weak for two consecutive years and wants to appeal.",
    },
  },
  {
    id: "s6",
    title: { ar: "مشروع صغير في التجربة", en: "Small business on probation" },
    text: {
      ar: "موظف في فترة التجربة يطلب إجازة تفرغ لإدارة مشروع صغير.",
      en: "An employee on probation asks for leave to run a small business.",
    },
  },
];
