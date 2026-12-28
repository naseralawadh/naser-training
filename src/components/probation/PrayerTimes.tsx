import type { DayInfo } from "@/lib/day";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

function clock(time: string, lang: Lang) {
  const [hours, minutes] = time.split(":").map(Number);
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-KW-u-nu-latn" : "en-GB", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(new Date(Date.UTC(2000, 0, 1, hours, minutes)));
}

export function PrayerTimes({ lang, timings }: { lang: Lang; timings: DayInfo["timings"] }) {
  const t = dict[lang].probation;
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(5rem,1fr))] gap-x-3 gap-y-2">
      {timings.map(({ name, time }) => (
        <div key={name}>
          <dt className="text-sm text-muted">{t.prayers[name]}</dt>
          <dd className="font-medium">{clock(time, lang)}</dd>
        </div>
      ))}
    </dl>
  );
}
