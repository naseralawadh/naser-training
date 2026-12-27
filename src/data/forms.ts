import type { Text } from "@/lib/types";

export interface FormField {
  label: Text;
  kind?: "line" | "box" | "choice";
  options?: Text[];
}

export interface FormTemplateData {
  id: string;
  title: Text;
  use: Text;
  fields: FormField[];
  signatures: Text[];
}

const employeeFields: FormField[] = [
  { label: { ar: "اسم الموظف", en: "Employee name" } },
  { label: { ar: "الرقم المدني", en: "Civil ID" } },
  { label: { ar: "الإدارة", en: "Department" } },
  { label: { ar: "تاريخ مباشرة العمل", en: "Start date" } },
];
const employee: Text = { ar: "توقيع الموظف", en: "Employee signature" };
const manager: Text = { ar: "توقيع الرئيس المباشر", en: "Direct manager signature" };
const hr: Text = { ar: "شؤون الموظفين", en: "HR" };
const scale: Text[] = [
  { ar: "1", en: "1" }, { ar: "2", en: "2" }, { ar: "3", en: "3" }, { ar: "4", en: "4" }, { ar: "5", en: "5" },
];

/** Training templates written for this project. They are not official forms. */
export const forms: FormTemplateData[] = [
  {
    id: "start",
    title: { ar: "إقرار مباشرة عمل", en: "Start of work notice" },
    use: { ar: "يعبأ في أول يوم عمل.", en: "Fill this in on the first day." },
    fields: [
      ...employeeFields,
      { label: { ar: "المسمى الوظيفي", en: "Job title" } },
      { label: { ar: "رقم قرار التعيين وتاريخه", en: "Appointment decision number and date" } },
    ],
    signatures: [employee, manager, hr],
  },
  {
    id: "review",
    title: { ar: "تقييم فترة التجربة", en: "Probation review" },
    use: { ar: "يعبأ في نهاية كل فترة من الفترات الأربع.", en: "Fill this in at the end of each of the four periods." },
    fields: [
      ...employeeFields,
      {
        label: { ar: "الفترة", en: "Period" },
        kind: "choice",
        options: [
          { ar: "الأولى", en: "First" }, { ar: "الثانية", en: "Second" },
          { ar: "الثالثة", en: "Third" }, { ar: "الرابعة", en: "Fourth" },
        ],
      },
      { label: { ar: "جودة العمل", en: "Quality of work" }, kind: "choice", options: scale },
      { label: { ar: "التعلم والتطور", en: "Learning and progress" }, kind: "choice", options: scale },
      { label: { ar: "الالتزام بالدوام", en: "Attendance" }, kind: "choice", options: scale },
      { label: { ar: "العمل الجماعي", en: "Teamwork" }, kind: "choice", options: scale },
      { label: { ar: "السلوك الوظيفي", en: "Conduct" }, kind: "choice", options: scale },
      { label: { ar: "ملاحظات", en: "Notes" }, kind: "box" },
    ],
    signatures: [employee, manager],
  },
  {
    id: "final",
    title: { ar: "توصية نهاية فترة التجربة", en: "End of probation recommendation" },
    use: {
      ar: "تعبأ قبل انتهاء سنة التجربة أو خلال الشهر التالي لها (المادة 13 من النظام).",
      en: "Fill this in before the probation year ends, or within the month after (Regulation, Article 13).",
    },
    fields: [
      ...employeeFields,
      {
        label: { ar: "التوصية", en: "Recommendation" },
        kind: "choice",
        options: [{ ar: "صالح للوظيفة", en: "Fit for the job" }, { ar: "غير صالح للوظيفة", en: "Not fit for the job" }],
      },
      { label: { ar: "الأسباب", en: "Reasons" }, kind: "box" },
    ],
    signatures: [manager, hr],
  },
  {
    id: "leave",
    title: { ar: "طلب إجازة", en: "Leave request" },
    use: { ar: "يقدم قبل بدء الإجازة الدورية.", en: "Submit this before annual leave begins." },
    fields: [
      ...employeeFields,
      {
        label: { ar: "نوع الإجازة", en: "Leave type" },
        kind: "choice",
        options: [
          { ar: "دورية", en: "Annual" }, { ar: "طارئة", en: "Emergency" },
          { ar: "مرضية", en: "Sick" }, { ar: "خاصة", en: "Special" },
        ],
      },
      { label: { ar: "من تاريخ", en: "From" } },
      { label: { ar: "إلى تاريخ", en: "To" } },
      { label: { ar: "ملاحظات", en: "Notes" }, kind: "box" },
    ],
    signatures: [employee, manager],
  },
];
