import type { Article, Text } from "@/lib/types";

export type ArticleRef = Pick<Article, "doc" | "no">;
export type Topic = "probation" | "evaluation" | "rights" | "duties";

export interface GuideEntry {
  id: string;
  topic: Topic;
  question: Text;
  answer: Text;
  refs: ArticleRef[];
  /** Words that lead the assistant to this answer. */
  keywords: string[];
}

/** Every answer is a short summary of the articles in refs. Add nothing without an article. */
export const guide: GuideEntry[] = [
  {
    id: "duration",
    topic: "probation",
    question: { ar: "كم مدة فترة التجربة؟", en: "How long is probation?" },
    answer: {
      ar: "سنة واحدة لمن يعين لأول مرة، فيما عدا الوظائف القيادية. وإذا انقضت بنجاح تحسب ضمن مدة الخدمة.",
      en: "One year for a first appointment, except for leadership posts. If you pass, it counts as part of your service.",
    },
    refs: [{ doc: "reg", no: "13" }, { doc: "law", no: "17" }],
    keywords: ["مدة التجربة", "كم مدة", "فترة التجربة", "how long", "probation", "duration"],
  },
  {
    id: "failing",
    topic: "probation",
    question: { ar: "ماذا يحدث إذا لم أجتز فترة التجربة؟", en: "What happens if I don't pass probation?" },
    answer: {
      ar: "يجوز فصل الموظف خلال فترة التجربة أو خلال شهر واحد من انتهائها إذا ثبت أنه غير صالح للقيام بأعباء وظيفته. ولا يستحق مكافأة عن تجربة انقضت بغير نجاح.",
      en: "You may be dismissed during probation, or within one month after it ends, if you are shown to be unfit for the job. No end-of-service reward is due for an unsuccessful probation.",
    },
    refs: [{ doc: "reg", no: "13" }],
    keywords: ["لم أجتز", "فصل", "رسوب", "غير صالح", "fail", "dismissed", "fired", "unfit", "don't pass"],
  },
  {
    id: "rehire",
    topic: "probation",
    question: { ar: "هل يخضع من يعاد تعيينه للتجربة؟", en: "Does a rehired employee have probation?" },
    answer: {
      ar: "نعم، إذا لم يكن قد أمضى فترة التجربة بنجاح في وظيفته السابقة، أو إذا كانت الوظيفة الجديدة تختلف عن السابقة.",
      en: "Yes, if they didn't pass probation in the earlier job, or if the new job is different from the earlier one.",
    },
    refs: [{ doc: "reg", no: "13" }],
    keywords: ["إعادة تعيين", "يعاد تعيينه", "rehire", "rehired", "again"],
  },
  {
    id: "who-assesses",
    topic: "evaluation",
    question: { ar: "كيف يكون التقييم في فترة التجربة؟", en: "How does assessment work during probation?" },
    answer: {
      ar: "تثبت الصلاحية أو عدمها وفقا لقواعد وإجراءات يضعها الوزير بالاتفاق مع ديوان الموظفين (ديوان الخدمة المدنية حاليا). لذلك اطلب القواعد المعتمدة في جهتك. التقييم كل ثلاثة أشهر في هذا الموقع متابعة داخلية، ولم ينص عليه القانون.",
      en: "Fitness is decided under rules set by the Minister in agreement with the Commission. Ask your own entity for its approved rules. The three-month reviews on this site are an internal follow-up. The law does not require them.",
    },
    refs: [{ doc: "reg", no: "13" }],
    keywords: ["كيف التقييم", "تقييم التجربة", "تقييم في فترة التجربة", "كيفية التقييم", "assessment", "assessed", "evaluated during probation"],
  },
  {
    id: "yearly",
    topic: "evaluation",
    question: { ar: "كيف يكون التقييم السنوي؟", en: "How does the yearly appraisal work?" },
    answer: {
      ar: "يقيم الرئيس المباشر كفاءة الموظف عن كل سنة ميلادية بتقدير ممتاز أو جيد جدا أو جيد أو ضعيف، ثم يعرضه على من يليه في المسؤولية.",
      en: "Your direct manager rates you for each calendar year as excellent, very good, good or weak, then passes it to the next level of management.",
    },
    refs: [{ doc: "reg", no: "14" }],
    keywords: ["التقييم السنوي", "سنوي", "ممتاز", "تقدير", "yearly", "annual appraisal", "rating"],
  },
  {
    id: "weak",
    topic: "evaluation",
    question: { ar: "هل أستطيع التظلم من تقرير ضعيف؟", en: "Can I appeal a weak report?" },
    answer: {
      ar: "نعم. تبلغك وحدة شؤون الموظفين بصورة من التقرير، ويجوز لك التظلم أمام لجنة شؤون الموظفين وطلب سماع أقوالك.",
      en: "Yes. HR must send you a copy of the report. You can appeal to the staff affairs committee and ask to be heard.",
    },
    refs: [{ doc: "reg", no: "16" }],
    keywords: ["تظلم", "ضعيف", "اعتراض", "appeal", "weak", "grievance"],
  },
  {
    id: "salary",
    topic: "rights",
    question: { ar: "متى يبدأ مرتبي؟", en: "When does my salary start?" },
    answer: {
      ar: "من تاريخ تسلمك العمل. وتستحق علاوة دورية في أول يناير أو أول يوليو التالي لمضي سنة من التعيين.",
      en: "From the day you start work. A periodic raise is due on the 1 January or 1 July that follows one year from your appointment.",
    },
    refs: [{ doc: "law", no: "18" }, { doc: "reg", no: "8" }, { doc: "reg", no: "20" }],
    keywords: ["مرتب", "راتب", "علاوة", "salary", "pay", "raise"],
  },
  {
    id: "annual-leave",
    topic: "rights",
    question: { ar: "كم إجازتي الدورية ومتى أستحقها؟", en: "How much annual leave do I get, and when?" },
    answer: {
      ar: "35 يوما في السنة، و45 يوما لمن قضى 15 سنة على الأقل في خدمة الدولة. ولا تمنح إلا بعد ستة شهور من تسلم العمل. ولا تحسب منها العطل الأسبوعية والرسمية.",
      en: "35 days a year, or 45 days after at least 15 years of state service. You can take it only after six months at work. Weekends and public holidays don't count towards it.",
    },
    refs: [{ doc: "law", no: "23 مكرر" }, { doc: "reg", no: "38" }],
    keywords: ["إجازة دورية", "إجازتي", "كم إجازة", "annual leave", "vacation", "holiday"],
  },
  {
    id: "emergency-leave",
    topic: "rights",
    question: { ar: "ما الإجازة الطارئة؟", en: "What is emergency leave?" },
    answer: {
      ar: "غياب لسبب طارئ لا يمكن الإبلاغ عنه مقدما: أربعة أيام في السنة على الأكثر، ويوم واحد في كل مرة. وتقدم أسبابك لرئيسك عند العودة.",
      en: "Absence for an urgent reason you couldn't report in advance: up to four days a year, one day at a time. You give your manager the reasons when you return.",
    },
    refs: [{ doc: "reg", no: "36" }],
    keywords: ["طارئة", "طارئ", "emergency", "urgent"],
  },
  {
    id: "sick-leave",
    topic: "rights",
    question: { ar: "كيف تمنح الإجازة المرضية؟", en: "How is sick leave granted?" },
    answer: {
      ar: "بقرار من الهيئة الطبية المختصة، ولمدة لا تزيد على سنتين. ويحدد مجلس الخدمة المدنية المدد وما يصرف خلالها من مرتب.",
      en: "By decision of the competent medical body, for up to two years. The Civil Service Council sets the lengths and the pay that applies.",
    },
    refs: [{ doc: "reg", no: "52" }, { doc: "reg", no: "53" }],
    keywords: ["مرضية", "مرض", "sick", "ill", "medical"],
  },
  {
    id: "family-leave",
    topic: "rights",
    question: { ar: "ما إجازة الوضع وإجازة الوفاة؟", en: "What maternity and bereavement leave is there?" },
    answer: {
      ar: "للموظفة شهران بمرتب كامل للوضع. وللموظف أربعة أيام على الأكثر بمرتب كامل عند وفاة الزوج أو قريب من الدرجة الأولى أو الثانية.",
      en: "Maternity leave is two months on full pay. Bereavement leave is up to four days on full pay for a spouse or a first or second degree relative.",
    },
    refs: [{ doc: "reg", no: "47" }, { doc: "reg", no: "44" }],
    keywords: ["وضع", "أمومة", "وفاة", "حمل", "maternity", "bereavement", "birth", "death"],
  },
  {
    id: "fair-process",
    topic: "rights",
    question: { ar: "هل يمكن معاقبتي دون تحقيق؟", en: "Can I be punished without an investigation?" },
    answer: {
      ar: "لا. لا توقع عقوبة تأديبية إلا بقرار مسبب بعد التحقيق معك وسماع أقوالك وتحقيق دفاعك.",
      en: "No. A penalty needs a reasoned decision, after an investigation in which you are heard and your defence is examined.",
    },
    refs: [{ doc: "reg", no: "55" }],
    keywords: ["عقوبة", "تحقيق", "تأديب", "penalty", "punished", "investigation", "discipline"],
  },
  {
    id: "duties",
    topic: "duties",
    question: { ar: "ما واجباتي الأساسية؟", en: "What are my main duties?" },
    answer: {
      ar: "أداء العمل بنفسك بأمانة وإتقان، وحسن معاملة المواطنين، وتخصيص وقت الدوام للعمل، وتنفيذ الأوامر في حدود القانون، والمحافظة على ممتلكات الدولة وكرامة الوظيفة.",
      en: "Do your own work honestly and well, treat citizens properly, use working hours for work, follow lawful orders, and protect state property and the dignity of the job.",
    },
    refs: [{ doc: "law", no: "24" }],
    keywords: ["واجبات", "واجباتي", "duties", "responsibilities"],
  },
  {
    id: "forbidden",
    topic: "duties",
    question: { ar: "ما المحظور على الموظف؟", en: "What am I not allowed to do?" },
    answer: {
      ar: "من ذلك: العمل للغير دون إذن كتابي من الوزير، واستغلال الوظيفة أو التوسط، وإفشاء المعلومات السرية، والاحتفاظ بأصول الوثائق الرسمية أو صورها، ومزاولة التجارة إلا في الحالات المسموح بها.",
      en: "This includes working for others without the Minister's written permission, using your post for favours, sharing confidential information, keeping official papers or copies, and running a business outside the permitted cases.",
    },
    refs: [{ doc: "law", no: "25" }, { doc: "law", no: "26" }],
    keywords: ["محظور", "ممنوع", "تجارة", "عمل آخر", "not allowed", "forbidden", "second job", "business"],
  },
  {
    id: "absence",
    topic: "duties",
    question: { ar: "ماذا لو غبت دون إذن؟", en: "What if I'm absent without permission?" },
    answer: {
      ar: "تحرم من مرتب مدة الانقطاع مع المساءلة التأديبية. وإذا بلغ الانقطاع 15 يوما متصلة أو 30 يوما غير متصلة خلال 12 شهرا اعتبرت مستقيلا.",
      en: "You lose pay for those days and may face discipline. After 15 days in a row, or 30 separate days within 12 months, you are treated as having resigned.",
    },
    refs: [{ doc: "reg", no: "81" }],
    keywords: ["غياب", "غبت", "انقطاع", "دون إذن", "absent", "absence", "without permission"],
  },
];
