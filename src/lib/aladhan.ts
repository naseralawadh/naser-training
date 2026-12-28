import "server-only";
import { cacheLife } from "next/cache";
import { PRAYERS, type DayInfo } from "./day";

const API = "https://api.aladhan.com/v1/timingsByCity";

interface AladhanResponse {
  data: {
    timings: Record<string, string>;
    date: {
      hijri: { day: string; year: string; month: { ar: string; en: string } };
      gregorian: { date: string };
    };
  };
}

/** Hijri date and prayer times in Kuwait. Only the date is sent, never employee details. */
export async function getDay(iso: string): Promise<DayInfo> {
  "use cache";
  cacheLife("max");
  const date = iso.split("-").reverse().join("-");
  const response = await fetch(`${API}/${date}?city=Kuwait&country=Kuwait&method=9`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Aladhan answered ${response.status}`);
  const { data } = (await response.json()) as AladhanResponse;
  // For a date it can't read, the API silently answers with today.
  if (data.date.gregorian.date !== date) throw new Error("Aladhan answered for another date");
  const { day, year, month } = data.date.hijri;
  return {
    hijri: { day: Number(day), year: Number(year), month: { ar: month.ar.replace(/[\u064b-\u0652]/g, ""), en: month.en } },
    timings: PRAYERS.map((name) => ({ name, time: data.timings[name].slice(0, 5) })),
  };
}
