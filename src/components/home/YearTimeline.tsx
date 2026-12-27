import { PERIODS } from "@/lib/dates";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

/** The probation year as four equal parts, with an alert mark at the end of each. */
export function YearTimeline({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <section aria-label={t.home.yearTitle} className="min-w-0">
      <ol className="grid gap-3 sm:grid-cols-4 sm:gap-0">
        {PERIODS.map((period) => (
          <li key={period} className="relative flex items-center justify-between gap-3 border-s-4 border-gold ps-4 sm:block sm:border-s-0 sm:border-t-4 sm:ps-4 sm:pe-0 sm:pt-5 sm:text-end">
            <span aria-hidden="true" className="absolute -start-[11px] top-1/2 size-[18px] -translate-y-1/2 rounded-full border-4 border-gold bg-brand-dark sm:-top-[11px] sm:start-auto sm:end-0 sm:translate-y-0" />
            <span className="font-semibold">{t.probation.periods[period]}</span>
            <span className="text-white/80 sm:block">{t.home.month} {period * 3}</span>
          </li>
        ))}
      </ol>
      <p className="mt-5 text-white/80">{t.home.yearNote}</p>
    </section>
  );
}
