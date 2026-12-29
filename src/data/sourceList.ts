import type { Text } from "@/lib/types";
import { sources } from "./sources";

export interface SourceEntry {
  id: string;
  name: Text;
  used: Text;
  covers: Text;
  checked: string; // YYYY-MM-DD
  href: string;
}

/** Kuwaiti government bodies only. Update "checked" whenever the data is reviewed. */
export const sourceList: SourceEntry[] = [
  {
    id: "encyclopedia",
    name: { ar: "الموسوعة القانونية والقضائية للوظائف الإشرافية", en: "Legal and Judicial Encyclopedia of Supervisory Posts" },
    used: {
      ar: "النص الكامل لقانون الخدمة المدنية ونظامها. نشرتها الأمانة العامة للمجلس الأعلى للتخطيط والتنمية.",
      en: "The full text of the Civil Service Law and Regulation. Published by the General Secretariat of the Supreme Council for Planning and Development.",
    },
    covers: { ar: "التعديلات حتى مارس 2023", en: "Amendments up to March 2023" },
    checked: "2026-12-27",
    href: sources.encyclopedia,
  },
  {
    id: "csc",
    name: { ar: "ديوان الخدمة المدنية: بحث عن تشريع", en: "Civil Service Commission: legislation search" },
    used: { ar: "أرقام وعناوين 1226 قرارا وتعميما", en: "Numbers and titles of 1,226 decisions and circulars" },
    covers: { ar: "قرارات المجلس حتى 2015، والتعاميم حتى 2024", en: "Council decisions up to 2015, circulars up to 2024" },
    checked: "2026-12-27",
    href: sources.legislationSearch,
  },
  {
    id: "gazette",
    name: { ar: "الكويت اليوم، الجريدة الرسمية", en: "Kuwait Al-Youm, the official gazette" },
    used: {
      ar: "أرقام قرارات مجلس الخدمة المدنية مع العدد والصفحة والتاريخ، من الفهرس العام لوزارة الإعلام",
      en: "Civil Service Council decision numbers with issue, page and date, from the Ministry of Information's public index",
    },
    covers: { ar: "24 مدخلا من 2018 إلى فبراير 2026", en: "24 entries from 2018 to February 2026" },
    checked: "2026-12-29",
    href: "https://kuwaitalyawm.media.gov.kw/",
  },
  {
    id: "kuna",
    name: { ar: "وكالة الأنباء الكويتية (كونا)", en: "Kuwait News Agency (KUNA)" },
    used: {
      ar: "نص المرسوم رقم 63 لسنة 2025، وبيان مجلس الوزراء عن المادة 45",
      en: "The text of Decree 63 of 2025, and the Cabinet statement on article 45",
    },
    covers: { ar: "أبريل 2025 إلى يناير 2026", en: "April 2025 to January 2026" },
    checked: "2026-12-29",
    href: "https://www.kuna.net.kw/",
  },
  {
    id: "kpa",
    name: { ar: "مؤسسة الموانئ الكويتية: دليل الإجازات", en: "Kuwait Ports Authority: leave guide" },
    used: {
      ar: "24 وثيقة مصورة: قرارات لمجلس الخدمة المدنية، وتعاميم للديوان، وقرار لمجلس الوزراء",
      en: "24 scanned documents: Civil Service Council decisions, Commission circulars and one Cabinet decision",
    },
    covers: { ar: "الإجازات والبعثات، من 1979 إلى 2017", en: "Leave and scholarships, from 1979 to 2017" },
    checked: "2026-12-29",
    href: "https://kpa.gov.kw/ar/guide-manual/vacations/",
  },
  {
    id: "kpa-hours",
    name: { ar: "مؤسسة الموانئ الكويتية: قواعد الدوام الرسمي", en: "Kuwait Ports Authority: working hours rules" },
    used: {
      ar: "نسخة مصورة من قرار مجلس الخدمة المدنية رقم 41 لسنة 2006، ومنها جدول الاستئذان",
      en: "A scan of Civil Service Council decision 41 of 2006, used for the short leave table",
    },
    covers: { ar: "النص الأصلي لسنة 2006. تعديلاته اللاحقة غير مشمولة.", en: "The original 2006 text, without later amendments" },
    checked: "2026-12-29",
    href: "https://kpa.gov.kw/ar/guide-manual/rules-and-controls/",
  },
  {
    id: "pifss",
    name: { ar: "التأمينات الاجتماعية: الدليل التشريعي", en: "Social Security: legislative guide" },
    used: { ar: "روابط كتب قانون التأمينات الاجتماعية وقراراته التنفيذية", en: "Links to the Social Security Law books and their executive decisions" },
    covers: { ar: "11 ملفا. راجع تاريخ الطبعة داخل كل ملف.", en: "11 files. Check the edition date inside each one." },
    checked: "2026-12-29",
    href: "https://www.pifss.gov.kw/sites/Ar/Pages/PensionSocialSecuritySector/LegislativeGuide.aspx",
  },
  {
    id: "pahw",
    name: { ar: "المؤسسة العامة للرعاية السكنية: القوانين", en: "Public Authority for Housing Welfare: laws" },
    used: { ar: "لائحة شئون التوظف الخاصة بموظفي المؤسسة", en: "The employment rules for that agency's own staff" },
    covers: { ar: "نسخة يناير 2026", en: "January 2026 edition" },
    checked: "2026-12-29",
    href: "https://pahw.gov.kw/Laws",
  },
  {
    id: "pafn",
    name: { ar: "الهيئة العامة للغذاء والتغذية", en: "Public Authority for Food and Nutrition" },
    used: { ar: "تعميم الهيئة عن مواعيد الدوام الرسمي والمرن", en: "Its circular on official and flexible working hours" },
    covers: { ar: "أكتوبر 2025", en: "October 2025" },
    checked: "2026-12-29",
    href: "https://www.pafn.gov.kw/",
  },
];
