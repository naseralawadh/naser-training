"use client";

import { formatWeekday } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { useDay } from "@/lib/useDay";
import type { Lang } from "@/lib/types";
import { PrayerTimes } from "./PrayerTimes";

/** Weekday, Hijri date and Kuwait prayer times for the day the employee starts. */
export function StartDayInfo({ lang, date, open = false }: { lang: Lang; date: string; open?: boolean }) {
  const t = dict[lang].probation;
  const state = useDay(date);
  if (state.status === "idle") return null;
  return (
    <div role="status" className="rounded-lg bg-paper px-3 py-2">
      {state.status === "loading" && <p className="text-muted">{dict[lang].loading}</p>}
      {state.status === "error" && <p className="text-muted">{t.dayError}</p>}
      {state.status === "ready" && (
        <>
          <p>
            <span className="text-muted">{t.hijri}: </span>
            <strong className="font-semibold">
              {formatWeekday(date, lang)}{lang === "ar" ? "، " : ", "}
              {state.day.hijri.day} {state.day.hijri.month[lang]} {state.day.hijri.year} {t.hijriEra}
            </strong>
          </p>
          <details open={open}>
            <summary className="min-h-11 cursor-pointer py-2 font-medium text-brand">{t.prayerTitle}</summary>
            <PrayerTimes lang={lang} timings={state.day.timings} />
            <p className="mt-2 text-sm text-muted">
              {t.daySource}{" "}
              <a href="https://aladhan.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">aladhan.com</a>
            </p>
          </details>
        </>
      )}
    </div>
  );
}
