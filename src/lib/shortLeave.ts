import type { Lang, NewShortLeave, ShortLeave } from "./types";

/** Civil Service Council decision 41 of 2006, article 26: the most allowed in one month. */
export const MONTHLY = { times: 4, minutes: 720 };

export const monthOf = (iso: string) => iso.slice(0, 7);

/** The approved short leaves of one month (YYYY-MM). */
export const approvedIn = (leaves: ShortLeave[], month: string) =>
  leaves.filter((leave) => leave.status === "approved" && monthOf(leave.date) === month);

export function usage(leaves: Pick<NewShortLeave, "minutes">[]) {
  const times = leaves.length;
  const minutes = leaves.reduce((sum, leave) => sum + leave.minutes, 0);
  return {
    times,
    minutes,
    timesLeft: Math.max(0, MONTHLY.times - times),
    minutesLeft: Math.max(0, MONTHLY.minutes - minutes),
    over: times > MONTHLY.times || minutes > MONTHLY.minutes,
  };
}

/** Newest month first. */
export function byMonth<T extends { date: string }>(leaves: T[]) {
  const months = new Map<string, T[]>();
  for (const leave of [...leaves].sort((a, b) => b.date.localeCompare(a.date))) {
    const month = monthOf(leave.date);
    months.set(month, [...(months.get(month) ?? []), leave]);
  }
  return [...months];
}

/** 90 gives "1 hour 30 minutes", with the right Arabic plurals. */
export function formatMinutes(total: number, lang: Lang) {
  const unit = (n: number, name: "hour" | "minute") =>
    new Intl.NumberFormat(lang === "ar" ? "ar-KW-u-nu-latn" : "en-GB", { style: "unit", unit: name, unitDisplay: "long" }).format(n);
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const parts = [hours || !minutes ? unit(hours, "hour") : "", minutes ? unit(minutes, "minute") : ""].filter(Boolean);
  return parts.join(lang === "ar" ? " و" : " ");
}
