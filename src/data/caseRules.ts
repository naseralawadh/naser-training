import type { ArticleRef } from "./guide";
import type { Text } from "@/lib/types";

export interface CaseFacts {
  /** The number that belongs to this rule, or null when it is missing or unclear. */
  days: number | null;
  months: number | null;
  years: number | null;
  inRow: boolean;
  separate: boolean;
  has: (...words: string[]) => boolean;
}

export interface CaseOutcome {
  tone: "ok" | "gold" | "danger";
  text: Text;
}

export interface CaseRule {
  id: string;
  title: Text;
  /** Text taken from the guide entry with this id, or written here from the articles in refs. */
  guide?: string;
  rule?: Text;
  refs: ArticleRef[];
  documents?: string[];
  /** The case must contain a word from every group. A word also matches longer words that start with it. */
  when: string[][];
  unless?: string[];
  outcome?: (facts: CaseFacts) => CaseOutcome | null;
}

const law = (no: string): ArticleRef => ({ doc: "law", no });
const reg = (no: string): ArticleRef => ({ doc: "reg", no });
const say = (tone: CaseOutcome["tone"], ar: string, en: string): CaseOutcome => ({ tone, text: { ar, en } });

/** Arabic counts: the noun changes with the number. */
const arabicCount = (n: number, one: string, two: string, few: string, many: string) =>
  n === 1 ? one : n === 2 ? two : n % 100 >= 3 && n % 100 <= 10 ? `${n} ${few}` : `${n} ${many}`;
const arabicDays = (n: number) => arabicCount(n, "يوم واحد", "يومان", "أيام", "يوما");
const arabicYears = (n: number) => arabicCount(n, "سنة واحدة", "سنتان", "سنوات", "سنة");

/** Words that show a number is time gone by, not the length of a leave. */
const AGO = ["قبل", "منذ", "مضى", "مضت", "مر على", "مرت", "ago", "since", "passed"];
const SERVED = [...AGO, "خدم", "خدمته", "خدمتها", "باشر", "عمل", "تعيين", "عين", "بدأ", "started", "joined", "service", "worked", "working", "hired"];
const PROBATION = ["تجربة", "التجربة", "probation"];
const DISMISS = ["فصل", "مفصول", "يفصل", "انهاء خدمة", "انهاء خدمات", "انهيت خدم", "dismiss", "fired", "terminat"];
const INVESTIGATE = ["تحقيق", "التحقيق", "investigat"];
const NO_INVESTIGATION = ["دون تحقيق", "بلا تحقيق", "غير تحقيق", "without an investigation", "without investigation", "without any investigation", "no investigation"];
const WEAK = ["ضعيف", "weak"];
const PROMOTION = ["ترقية", "الترقية", "ترقيته", "ترقيتها", "يترقى", "promot"];
const PENALTY = ["عقوبة", "عقوبات", "عوقب", "معاقبة", "خصم", "انذار", "مخالفة", "تأديب", "penalt", "punish", "warning", "deduct", "misconduct", "disciplin"];

/** Every rule restates the articles or documents it names. Add nothing without one. */
export const caseRules: CaseRule[] = [
  {
    id: "probation",
    title: { ar: "فترة التجربة", en: "Probation" },
    guide: "duration",
    refs: [reg("13"), law("17")],
    when: [PROBATION],
  },
  {
    id: "probation-fail",
    title: { ar: "عدم اجتياز التجربة", en: "Not passing probation" },
    guide: "failing",
    refs: [reg("13")],
    when: [PROBATION, [...DISMISS, "غير صالح", "عدم صلاحية", "لم يجتز", "لم تجتز", "رسب", "ضعيف", "unfit", "fail", "poor", "weak"]],
  },
  {
    id: "rehire",
    title: { ar: "إعادة التعيين", en: "Rehiring" },
    guide: "rehire",
    refs: [reg("13")],
    when: [["اعادة تعيين", "اعيد تعيين", "يعاد تعيين", "rehire"]],
  },
  {
    id: "absence",
    title: { ar: "الانقطاع عن العمل دون إذن", en: "Absence without permission" },
    guide: "absence",
    refs: [reg("81"), law("23")],
    when: [["غاب", "غابت", "غياب", "غبت", "تغيب", "يغيب", "انقطع", "انقطاع", "absen", "missed work"]],
    outcome: ({ days, inRow, separate, has }) => {
      if (days === null) return null;
      const amount = arabicDays(days);
      const verdict =
        days >= 30 && !inRow ? say("danger", `${amount} تبلغ الحد إذا كانت متصلة أو وقعت خلال 12 شهرا: يعتبر الموظف مستقيلا بحكم القانون.`, `${days} days reach the limit if they were in a row or fell within 12 months: the employee is treated as having resigned.`)
          : days >= 15 && inRow ? say("danger", `${amount} متصلة تبلغ الحد: يعتبر الموظف مستقيلا بحكم القانون.`, `${days} days in a row reach the limit: the employee is treated as having resigned.`)
            : days >= 15 && !separate ? say("gold", `إذا كانت الأيام متصلة اعتبر الموظف مستقيلا، لأن الحد 15 يوما. وإذا كانت متفرقة فلم تبلغ حد 30 يوما.`, `If the ${days} days were in a row, the employee is treated as having resigned, because the limit is 15. If they were separate, they are below the 30-day limit.`)
              : say("gold", `${amount} أقل من الحد الذي يعتبر عنده مستقيلا. لكنه يحرم من مرتب هذه الأيام، وتجوز مساءلته تأديبيا.`, `${days} days is below the limit for being treated as resigned. But pay for those days is lost, and discipline is possible.`);
      if (has("دون اذن", "بلا اذن", "غير اذن", "دون عذر", "بلا عذر", "دون موافقة", "without permission", "without approval", "without leave", "no permission", "unauthori")) return verdict;
      return say("gold", `لا تنطبق المادة إذا كان الغياب بإذن أو بإجازة مصرح بها. أما إذا كان دون إذن: ${verdict.text.ar}`, `The article does not apply if there was permission or approved leave. If there was none: ${verdict.text.en}`);
    },
  },
  {
    id: "attendance",
    title: { ar: "الالتزام بالدوام", en: "Working hours" },
    rule: {
      ar: "على الموظف أن يخصص وقت العمل الرسمي لأداء واجبات وظيفته. ومواعيد الدوام المرن تطبقها كل جهة، فراجع تعميم جهتك.",
      en: "Employees must use official working hours for their duties. Each entity applies its own flexible hours, so check your entity's circular.",
    },
    refs: [law("24")],
    documents: ["pafn-2025"],
    when: [["تأخر", "تأخير", "يتأخر", "بصمة", "البصمة", "دوام مرن", "الدوام", "late for", "late to", "arrives late", "flexible hours", "fingerprint"]],
  },
  {
    id: "emergency",
    title: { ar: "الإجازة الطارئة", en: "Emergency leave" },
    guide: "emergency-leave",
    refs: [reg("36")],
    documents: ["kpa-17"],
    when: [["طارئ", "طارئة", "emergency", "urgent"]],
    outcome: ({ days }) =>
      days === null ? null
        : days > 1 ? say("danger", `${arabicDays(days)} إذا كانت في مرة واحدة تتجاوز الحد. الإجازة الطارئة يوم واحد في كل مرة، وأربعة أيام في السنة على الأكثر.`, `${days} days is over the limit if taken at one time. Emergency leave is one day at a time and at most four days a year.`)
          : say("ok", "يوم واحد ضمن الحد، إذا بقي للموظف رصيد من الأيام الأربعة وقبل رئيسه الأسباب.", "One day is within the limit, if some of the four days are left and the manager accepts the reasons."),
  },
  {
    id: "annual",
    title: { ar: "الإجازة الدورية", en: "Annual leave" },
    guide: "annual-leave",
    refs: [law("23 مكرر"), reg("38"), reg("40")],
    documents: ["kpa-1"],
    when: [["اجازة دورية", "اجازته الدورية", "اجازتها الدورية", "الاجازة الدورية", "الاجازات الدورية", "اجازة سنوية", "رصيد اجازات", "رصيد الاجازات", "annual leave", "vacation"]],
    outcome: ({ months, years, has }) => {
      if (!has(...SERVED)) return null;
      if (months !== null && years === null && months < 6)
        return say("danger", `المدة أقل من ستة شهور. لا تمنح الإجازة الدورية إلا بعد ستة شهور من تسلم العمل.`, `Only ${months} months have passed. Annual leave is granted only after six months at work.`);
      if (years !== null)
        return years >= 15
          ? say("ok", `مدة الخدمة ${arabicYears(years)}، فالإجازة 45 يوما في السنة.`, `${years} years of state service gives 45 days a year.`)
          : say("ok", `مدة الخدمة ${arabicYears(years)}، وهي أقل من 15 سنة، فالإجازة 35 يوما في السنة.`, `${years} years of state service gives 35 days a year, because it is under 15 years.`);
      return null;
    },
  },
  {
    id: "cash",
    title: { ar: "البدل النقدي عن الإجازات", en: "Cash for unused leave" },
    rule: {
      ar: "يستحق الموظف عند انتهاء خدمته بدلا نقديا عن رصيد إجازاته الدورية بما لا يزيد على 180 يوما، على أساس آخر مرتب. أما الصرف أثناء الخدمة فألغاه المرسوم رقم 63 لسنة 2025.",
      en: "At the end of service, unused annual leave is paid in cash for up to 180 days, based on the last salary. Payment while still in service was repealed by Decree 63 of 2025.",
    },
    refs: [reg("41")],
    when: [["بيع اجازات", "بيع الاجازات", "بيع رصيد", "يبيع", "بدل نقدي", "البدل النقدي", "بدل اجازات", "بدل الاجازات", "sell", "cash"]],
  },
  {
    id: "sick",
    title: { ar: "الإجازة المرضية", en: "Sick leave" },
    guide: "sick-leave",
    refs: [reg("52"), reg("53")],
    documents: ["kpa-23", "kpa-21", "kpa-25"],
    when: [["مرضية", "المرضية", "مرض", "مرضت", "اصيب", "sick", "ill ", "illness"]],
  },
  {
    id: "maternity",
    title: { ar: "إجازة الوضع", en: "Maternity leave" },
    rule: {
      ar: "للموظفة إجازة خاصة بمرتب كامل لمدة شهرين للوضع، لا تحسب من إجازاتها الأخرى، بشرط أن يتم الوضع خلالها.",
      en: "Two months of special leave on full pay, not taken from other leave, provided the birth happens during it.",
    },
    refs: [reg("47")],
    when: [["اجازة وضع", "اجازة الوضع", "ولادة", "الولادة", "حامل", "امومة", "انجبت", "maternity", "pregnan", "gave birth"]],
  },
  {
    id: "widow",
    title: { ar: "وفاة زوج الموظفة", en: "Death of an employee's husband" },
    rule: {
      ar: "يجوز بموافقة الوزير منح الموظفة المسلمة التي يتوفى زوجها إجازة خاصة بمرتب كامل لمدة أربعة أشهر وعشرة أيام من تاريخ الوفاة.",
      en: "With the Minister's approval, a Muslim employee whose husband dies may get special leave on full pay for four months and ten days from the date of death.",
    },
    refs: [reg("48")],
    when: [["توفي زوجها", "وفاة زوجها", "مات زوجها", "her husband died", "husband died", "husband's death", "husband s death"]],
  },
  {
    id: "bereavement",
    title: { ar: "إجازة الوفاة", en: "Bereavement leave" },
    rule: {
      ar: "إجازة بمرتب كامل لا تزيد على أربعة أيام، عند وفاة الزوج أو قريب من الدرجة الأولى أو الثانية.",
      en: "Up to four days on full pay when a spouse or a first or second degree relative dies.",
    },
    refs: [reg("44")],
    documents: ["kpa-41"],
    when: [["توفي", "توفيت", "وفاة", "الوفاة", "bereavement", "died", "death"]],
    outcome: ({ days, has }) =>
      days === null || has(...AGO) ? null
        : days > 4 ? say("danger", `${arabicDays(days)} أكثر من الحد. إجازة الوفاة أربعة أيام على الأكثر.`, `${days} days is over the limit. Bereavement leave is at most four days.`)
          : say("ok", "المدة ضمن حد الأيام الأربعة، إذا كان المتوفى الزوج أو قريبا من الدرجة الأولى أو الثانية.", "This is within the four-day limit, if the deceased is a spouse or a first or second degree relative."),
  },
  {
    id: "child-hospital",
    title: { ar: "مرافقة الطفل المريض بالمستشفى", en: "Staying with a sick child in hospital" },
    rule: {
      ar: "وفقا لقرار مجلس الخدمة المدنية رقم 7 لسنة 2011: تستحق الموظفة الكويتية إجازة خاصة براتب كامل لمرافقة طفلها المريض الذي يرقد بالمستشفى داخل البلاد، ويجوز منحها لغير الكويتية. ويثبت احتياجه إلى الأم بتقرير طبي معتمد من وزارة الصحة.",
      en: "Under Civil Service Council decision 7 of 2011, a Kuwaiti woman employee is due special leave on full pay to stay with her sick child in a hospital inside Kuwait. It may also be given to non-Kuwaiti women. A medical report approved by the Ministry of Health must show the need.",
    },
    refs: [],
    documents: ["kpa-63"],
    when: [["طفل", "ابنها", "ابنتها", "child", "her son", "her daughter"], ["مستشفى", "المستشفى", "hospital"]],
  },
  {
    id: "escort",
    title: { ar: "مرافقة مريض للعلاج في الخارج", en: "Accompanying a patient abroad" },
    rule: {
      ar: "النص المحفوظ يجيز إجازة خاصة حتى ستة شهور بمرتب كامل إذا قررت وزارة الصحة علاج المريض في الخارج مع مرافق، وبعد استنفاد رصيد الإجازات الدورية. ووافق مجلس الوزراء في أبريل 2025 على نص جديد يرفعها إلى سنة، فتأكد من شؤون الموظفين أي النصين يطبق.",
      en: "The saved text allows up to six months of special leave on full pay when the Ministry of Health sends a patient abroad with a companion, once annual leave is used up. In April 2025 the Cabinet approved a new text that raises this to one year. Ask HR which text applies.",
    },
    refs: [reg("45")],
    when: [["مرافق", "مرافقة", "يرافق", "ترافق", "لمرافقة", "accompan"], ["الخارج", "خارج", "abroad", "overseas"], ["مريض", "المريض", "علاج", "العلاج", "patient", "treatment"]],
  },
  {
    id: "spouse",
    title: { ar: "مرافقة الزوج الموظف في الخارج", en: "Accompanying a spouse posted abroad" },
    rule: {
      ar: "وفقا لقرار مجلس الخدمة المدنية رقم 6 لسنة 2012: يجوز للوزير منح الموظف أو الموظفة إجازة خاصة بمرتب لمرافقة الزوج الموظف في الخارج إذا نقل أو أوفد أو أعير، على ألا تقل مدة ذلك عن ستة أشهر متصلة، وأن يكون الزوج موظفا في جهة حكومية.",
      en: "Under Civil Service Council decision 6 of 2012, the Minister may grant paid special leave to accompany an employed spouse who is transferred, sent on a mission or seconded abroad for at least six months in a row. The spouse must work for a government body.",
    },
    refs: [reg("49")],
    documents: ["kpa-43", "kpa-45"],
    when: [["مرافق", "مرافقة", "يرافق", "ترافق", "لمرافقة", "accompan"], ["زوج", "زوجها", "زوجته", "الزوج", "husband", "wife", "spouse"]],
    unless: ["مريض", "المريض", "علاج", "العلاج", "patient", "treatment"],
  },
  {
    id: "hajj",
    title: { ar: "إجازة الحج", en: "Hajj leave" },
    rule: {
      ar: "يجوز للوزير منح إجازة خاصة بمرتب كامل 30 يوما لأداء فريضة الحج، مرة واحدة طوال مدة الخدمة، ولا تحسب من الإجازات الأخرى.",
      en: "The Minister may grant 30 days of special leave on full pay for Hajj, once in the whole period of service. It is not taken from other leave.",
    },
    refs: [reg("43")],
    when: [["حج", "الحج", "hajj"]],
  },
  {
    id: "unpaid",
    title: { ar: "إجازة خاصة بدون مرتب", en: "Unpaid special leave" },
    rule: {
      ar: "يجوز بموافقة الوزير منح إجازة خاصة بدون مرتب لا تزيد على 15 يوما في السنة لأسباب مقبولة. وتوجد إجازات خاصة أخرى وفقا لقواعد مجلس الخدمة المدنية.",
      en: "With the Minister's approval, up to 15 unpaid days a year may be granted for acceptable reasons. Other special leave exists under Civil Service Council rules.",
    },
    refs: [reg("50"), reg("51")],
    when: [["بدون مرتب", "بدون راتب", "دون راتب", "دون مرتب", "unpaid"]],
    outcome: ({ days, has }) =>
      days === null || has(...AGO) ? null
        : days > 15 ? say("danger", `${arabicDays(days)} أكثر من حد المادة 50 وهو 15 يوما في السنة. راجع قواعد الإجازات الخاصة الأخرى في المادة 51.`, `${days} days is over the 15-day yearly limit in article 50. Check the other special leave rules under article 51.`)
          : say("ok", "المدة ضمن حد 15 يوما في السنة، وتحتاج إلى موافقة الوزير.", "This is within the 15-day yearly limit and needs the Minister's approval."),
  },
  {
    id: "study",
    title: { ar: "البعثات والإجازات الدراسية", en: "Scholarships and study leave" },
    rule: {
      ar: "يجوز منح الموظفين إجازات دراسية أو بعثات بمرتب كامل أو مخفض أو بدون مرتب، وفقا لشروط يحددها مجلس الخدمة المدنية.",
      en: "Employees may get study leave or scholarships on full, reduced or no pay, under conditions set by the Civil Service Council.",
    },
    refs: [law("22")],
    documents: ["kpa-47", "kpa-53", "kpa-55"],
    when: [["اجازة دراسية", "بعثة", "ماجستير", "الماجستير", "دكتوراه", "الدكتوراه", "scholarship", "study leave", "master s", "phd"]],
  },
  {
    id: "sme",
    title: { ar: "التفرغ لمشروع صغير أو متوسط", en: "Leave to run a small or medium business" },
    rule: {
      ar: "وفقا لقرار مجلس الخدمة المدنية رقم 39 لسنة 2016: إجازة خاصة بمرتب بعد موافقة الصندوق الوطني، حتى ثلاث سنوات، ولا تتكرر بعد استنفاد حدها الأقصى.",
      en: "Under Civil Service Council decision 39 of 2016: paid special leave after the National Fund approves, for up to three years. It cannot be repeated once the maximum is used.",
    },
    refs: [],
    documents: ["kpa-39", "kpa-37"],
    when: [["مشروع صغير", "مشروعا صغيرا", "مشروعه الصغير", "مشروع متوسط", "المشروعات الصغيرة", "مشروعات صغيرة", "الصندوق الوطني", "small business", "national fund"]],
    outcome: ({ has }) =>
      has(...PROBATION) ? say("danger", "لا يجوز التصريح بهذه الإجازة خلال فترة التجربة إلا بعد قضائها بنجاح.", "This leave is not allowed during probation. The employee must pass probation first.") : null,
  },
  {
    id: "weak",
    title: { ar: "تقرير كفاءة بدرجة ضعيف", en: "A weak appraisal" },
    rule: {
      ar: "تبلغ وحدة شؤون الموظفين الموظف بصورة من التقرير، ويجوز له التظلم أمام لجنة شؤون الموظفين وطلب سماع أقواله. والتقرير النهائي بدرجة ضعيف يحرمه من أول علاوة دورية أو ترقية، إلى أن يحصل على تقرير جيد على الأقل.",
      en: "HR sends the employee a copy, and they may appeal to the staff affairs committee and ask to be heard. A final weak report blocks the next raise or promotion until a report of at least good.",
    },
    refs: [reg("16"), reg("18")],
    when: [WEAK],
  },
  {
    id: "weak-again",
    title: { ar: "تكرار تقدير ضعيف", en: "Repeated weak appraisals" },
    rule: {
      ar: "بعد تقريرين نهائيين متتاليين بدرجة ضعيف يعرض الأمر على وكيل الوزارة للنظر في عقوبة غير الفصل. وإذا حصل في السنة التالية على تقرير نهائي ثالث بدرجة ضعيف اعتبر مفصولا من الخدمة.",
      en: "After two final weak reports in a row, the case goes to the Undersecretary, who may consider a penalty other than dismissal. A third final weak report the next year means dismissal.",
    },
    refs: [reg("17")],
    when: [WEAK, ["تقريرين", "متتاليين", "سنتين", "مرتين", "ثلاث", "عامين", "two", "twice", "three", "consecutive"]],
  },
  {
    id: "discipline",
    title: { ar: "العقوبات التأديبية", en: "Disciplinary penalties" },
    rule: {
      ar: "لا توقع عقوبة إلا بقرار مسبب بعد التحقيق مع الموظف وسماع أقواله وتحقيق دفاعه. وحد الخصم من المرتب 15 يوما في المرة الواحدة و90 يوما خلال 12 شهرا.",
      en: "A penalty needs a reasoned decision after an investigation in which the employee is heard. A pay deduction is limited to 15 days each time and 90 days within 12 months.",
    },
    refs: [reg("55"), reg("60"), law("27")],
    when: [[...PENALTY, ...INVESTIGATE, ...NO_INVESTIGATION]],
    outcome: ({ days, has }) => {
      const deduction = days !== null && has("خصم", "deduct");
      if (has(...NO_INVESTIGATION)) {
        const over = deduction && days > 15;
        return say("danger", `لا يجوز توقيع العقوبة دون تحقيق وسماع أقوال الموظف.${over ? ` كما أن خصم ${days} يوما في مرة واحدة يتجاوز الحد وهو 15 يوما.` : ""}`, `The penalty is not allowed without an investigation in which the employee is heard.${over ? ` A ${days}-day deduction at one time is also over the 15-day limit.` : ""}`);
      }
      if (deduction)
        return days > 15
          ? say("danger", `خصم ${days} يوما في مرة واحدة يتجاوز الحد وهو 15 يوما.`, `A ${days}-day deduction at one time is over the 15-day limit.`)
          : say("ok", `خصم ${arabicDays(days)} ضمن حد المرة الواحدة، بشرط التحقيق والقرار المسبب.`, `A ${days}-day deduction is within the limit for one time, if there was an investigation and a reasoned decision.`);
      return null;
    },
  },
  {
    id: "suspension",
    title: { ar: "الوقف عن العمل", en: "Suspension from work" },
    rule: {
      ar: "يكون الوقف بقرار مسبب لمدة لا تجاوز ثلاثة أشهر، ويجوز مده لمدة مماثلة. وإذا كان لمصلحة التحقيق أوقف صرف نصف المرتب، ويرد إذا ثبت عدم المسؤولية أو كانت العقوبة إنذارا أو خصما لا يزيد على أسبوع.",
      en: "Suspension needs a reasoned decision, for up to three months, renewable once for the same length. If it serves an investigation, half the salary is held. It is returned if the employee is cleared, or gets only a warning or a deduction of up to a week.",
    },
    refs: [law("30"), reg("54")],
    when: [["اوقف موظف", "اوقف الموظف", "اوقفت", "ايقاف موظف", "ايقاف الموظف", "وقف عن العمل", "الوقف عن العمل", "ايقافه عن العمل", "اوقف عن العمل", "ايقاف عن العمل", "موقوف", "suspend", "suspension"]],
  },
  {
    id: "dismissal-appeal",
    title: { ar: "التظلم من قرار الفصل", en: "Appealing a dismissal" },
    rule: {
      ar: "لمن عوقب بالفصل حق الاطلاع على التحقيقات. ويقدم التظلم خلال 30 يوما من تاريخ إبلاغه بالقرار: إلى الوزير، أو إلى مجلس الخدمة المدنية لشاغلي مجموعة الوظائف العامة.",
      en: "An employee punished by dismissal may see the investigation file. The appeal is due within 30 days of being told: to the Minister, or to the Civil Service Council for the general posts group.",
    },
    refs: [reg("66")],
    when: [DISMISS, ["تظلم", "التظلم", "يتظلم", "اعتراض", "يعترض", "appeal", "object"]],
    outcome: ({ days, has }) =>
      days === null || !has(...AGO) ? null
        : days > 30 ? say("danger", `مضى ${arabicDays(days)}، وميعاد التظلم 30 يوما من الإبلاغ بالقرار.`, `${days} days have passed. The limit is 30 days from being told of the decision.`)
          : say("ok", `${arabicDays(days)} ضمن ميعاد التظلم وهو 30 يوما من الإبلاغ بالقرار.`, `${days} days is within the 30-day limit, counted from being told of the decision.`),
  },
  {
    id: "promotion-penalty",
    title: { ar: "الترقية بعد عقوبة أو أثناء التحقيق", en: "Promotion after a penalty or during an investigation" },
    rule: {
      ar: "لا تجوز ترقية الموظف المحال إلى التحقيق خلال مدة الإحالة. وبعد العقوبة تؤجل الترقية: ستة شهور للخصم الذي يزيد على أسبوع، وسنة لخفض المرتب، وسنتان لخفض الدرجة.",
      en: "An employee under investigation cannot be promoted during that time. After a penalty, promotion waits six months for a deduction of more than a week, one year for reduced salary, and two years for a lower grade.",
    },
    refs: [reg("67"), reg("68")],
    when: [PROMOTION, [...PENALTY, ...INVESTIGATE]],
  },
  {
    id: "promotion",
    title: { ar: "الترقية", en: "Promotion" },
    rule: {
      ar: "تكون الترقية بالأقدمية في أول يناير أو أول يوليو التالي لمضي سنة على بلوغ المرتب آخر مربوط الدرجة. وتجوز بالاختيار بشروط، منها وجود درجة شاغرة، وتقدير ممتاز نهائي في كل من السنتين الأخيرتين.",
      en: "Promotion by seniority falls on the 1 January or 1 July after one year at the top salary of the grade. Promotion by selection has conditions, including a vacant grade and a final excellent rating in each of the last two years.",
    },
    refs: [reg("22"), reg("23"), reg("24")],
    when: [PROMOTION],
  },
  {
    id: "raise",
    title: { ar: "المرتب والعلاوة الدورية", en: "Salary and periodic raise" },
    guide: "salary",
    refs: [law("18"), reg("8"), reg("20")],
    when: [["علاوة", "العلاوة", "علاوته", "علاوتها", "اول راتب", "اول مرتب", "raise", "first salary"]],
  },
  {
    id: "overtime",
    title: { ar: "العمل الإضافي", en: "Overtime" },
    rule: {
      ar: "يجوز تكليف الموظف بالعمل في غير الأوقات الرسمية إذا اقتضت ذلك مصلحة العمل أو طبيعة الوظيفة. ويحدد مجلس الخدمة المدنية شروط التعويض عنه.",
      en: "An employee may be asked to work outside official hours if the work or the job requires it. The Civil Service Council sets the conditions for payment.",
    },
    refs: [law("24"), law("19")],
    when: [["عمل اضافي", "العمل الاضافي", "عملا اضافيا", "اعمال اضافية", "ساعات اضافية", "بعد الدوام", "overtime", "extra hours"]],
  },
  {
    id: "resignation",
    title: { ar: "الاستقالة", en: "Resignation" },
    rule: {
      ar: "تكون الاستقالة مكتوبة وخالية من أي شرط. وللسلطة المختصة إرجاؤها خلال 30 يوما من تقديمها، وإلا اعتبرت مقبولة. ولا يتأخر قبولها أكثر من ستة أشهر. وعلى الموظف أن يستمر في عمله حتى تقبل.",
      en: "A resignation must be written and free of conditions. The authority may postpone it within 30 days, or it counts as accepted. Acceptance cannot be delayed more than six months. The employee keeps working until then.",
    },
    refs: [reg("74"), reg("75")],
    when: [["استقال", "استقالت", "استقالة", "الاستقالة", "استقالته", "استقالتها", "يستقيل", "تستقيل", "resign"]],
    outcome: ({ days, has }) => {
      if (has(...INVESTIGATE)) return say("danger", "لا يجوز قبول الاستقالة والموظف محال إلى التحقيق. ويجوز قبولها بعد انتهائه إذا لم تكن العقوبة هي الفصل.", "The resignation cannot be accepted while the employee is under investigation. It may be accepted afterwards, unless the penalty is dismissal.");
      if (days === null || !has(...AGO)) return null;
      return days > 30
        ? say("gold", `مضى ${arabicDays(days)}. إذا لم ترجأ الاستقالة خلال أول 30 يوما فقد اعتبرت مقبولة بحكم القانون.`, `${days} days have passed. If it was not postponed in the first 30 days, it counts as accepted by law.`)
        : say("ok", `مضى ${arabicDays(days)}، ولم تنته مهلة الـ30 يوما بعد.`, `${days} days have passed, so the 30-day period is not over yet.`);
    },
  },
  {
    id: "transfer",
    title: { ar: "النقل والندب", en: "Transfer and secondment" },
    rule: {
      ar: "يكون النقل إلى وظيفة من الدرجة والمجموعة نفسيهما، وبين الجهات بموافقة الجهتين. ولا تجاوز مدة الندب سنة، قابلة للتجديد حتى أربع سنوات.",
      en: "A transfer is to a post of the same grade and group, and between entities it needs both to agree. A secondment lasts up to one year, renewable up to four years.",
    },
    refs: [reg("31"), reg("32")],
    when: [["نقله", "نقلها", "النقل", "نقل موظف", "نقل الموظف", "نقلت", "نقلي", "نقل الى", "نقل من", "ينقل", "تنقل", "ندب", "الندب", "انتداب", "transfer", "second to", "secondment"]],
  },
  {
    id: "other-work",
    title: { ar: "العمل للغير والتجارة", en: "Outside work and business" },
    rule: {
      ar: "يحظر العمل للغير ولو خارج وقت الدوام إلا بإذن كتابي من الوزير، وعدم الحصول عليه مخالفة تأديبية. ويحظر العمل التجاري إلا في الحالات التي يحددها مجلس الخدمة المدنية.",
      en: "Working for others, even after hours, needs the Minister's written permission. Not having it is a disciplinary offence. Business activity is banned except in cases set by the Civil Service Council.",
    },
    refs: [law("25"), law("26")],
    when: [["تجارة", "تجاري", "التجارة", "عمل اخر", "وظيفة اخرى", "يعمل مساء", "شركة خاصة", "يعمل لدى شركة", "عمل خاص", "second job", "runs a business", "works for a company", "side job"]],
  },
  {
    id: "confidential",
    title: { ar: "المعلومات والوثائق السرية", en: "Confidential information and papers" },
    rule: {
      ar: "يحظر الإدلاء بمعلومات عن الأعمال السرية أو نشرها إلا بإذن كتابي من الوزير، ويستمر الحظر بعد انتهاء الخدمة. ويحظر الاحتفاظ بأصول الوثائق الرسمية أو صورها.",
      en: "Confidential work information may not be shared or published without the Minister's written permission, even after leaving. Keeping official papers or copies is banned.",
    },
    refs: [law("25"), law("27")],
    when: [["سري", "سرية", "السرية", "افشاء", "افشى", "صور مستند", "نشر مستند", "نشر وثيقة", "وثائق رسمية", "confidential", "leak", "official papers", "official document"]],
  },
  {
    id: "overpaid",
    title: { ar: "مبلغ صرف بغير وجه حق", en: "Money paid by mistake" },
    rule: {
      ar: "يجوز استرداد ما صرف للموظف بغير وجه حق، ولا يتجاوز الخصم نصف المستحق له. ويسقط حق الجهة في الاسترداد بعد خمس سنوات من الصرف، إلا في حالة الغش.",
      en: "Money paid without right may be recovered, but the deduction cannot exceed half of what the employee is due. The right to recover ends five years after payment, except in cases of fraud.",
    },
    refs: [law("20"), law("21")],
    when: [["بالخطأ", "وجه حق", "بغير حق", "دون حق", "overpaid", "paid by mistake"]],
    outcome: ({ years }) =>
      years === null ? null
        : years > 5 ? say("gold", `إذا مضت ${arabicYears(years)} على الصرف فقد سقط حق الجهة في الاسترداد، ما لم يكن بغش أو سبقته مطالبة كتابية.`, `If ${years} years have passed since payment, the right to recover it has ended, unless there was fraud or an earlier written claim.`)
          : say("gold", `لم تتجاوز المدة خمس سنوات، فالاسترداد ما زال جائزا.`, `The five-year period has not been exceeded, so recovery is still possible.`),
  },
];
