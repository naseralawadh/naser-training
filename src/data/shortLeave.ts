import type { Text } from "@/lib/types";

/** Civil Service Council decision 41 of 2006, article 26. Read from the scanned decision on 29 December 2026. */
export const shortLeave: { source: string; rows: { label: Text; value: Text; main?: boolean }[] } = {
  source:
    "https://kpa.gov.kw/media/filer_public/00/4b/004b402a-83f8-47c1-9570-de5a6f546269/qrr_lkhdm_lmdny_rqm_41-2006_qwd_whkm_wdwbt_lml_lrsmynzm_ldwm_lrsmy-ltgyyb_ljzyy.pdf#page=6",
  rows: [
    {
      label: { ar: "عدد المرات في الشهر", en: "Times a month" },
      value: { ar: "4 مرات على الأكثر", en: "4 at most" },
      main: true,
    },
    {
      label: { ar: "مجموع المدة في الشهر", en: "Total time a month" },
      value: { ar: "12 ساعة على الأكثر", en: "12 hours at most" },
      main: true,
    },
    {
      label: { ar: "مدة المرة الواحدة", en: "Length of each one" },
      value: { ar: "يقدرها رئيسك المباشر حسب السبب", en: "Your direct manager decides, based on your reason" },
    },
    {
      label: { ar: "وقت الاستئذان", en: "When" },
      value: { ar: "في بداية الدوام أو أثنائه أو حتى نهايته", en: "At the start of the day, during it, or until it ends" },
    },
  ],
};
