import { PERIODS, dueDate } from "./dates";
import { dict } from "./dict";
import type { Employee, Lang } from "./types";

const compact = (iso: string) => iso.replaceAll("-", "");
const escape = (s: string) => s.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");

/** Calendar lines may hold 75 bytes at most. Arabic letters take two. */
function fold(line: string) {
  const encoder = new TextEncoder();
  const out: string[] = [];
  let part = "";
  let size = 0;
  for (const char of line) {
    const bytes = encoder.encode(char).length;
    if (size + bytes > 73) {
      out.push(part);
      part = " ";
      size = 1;
    }
    part += char;
    size += bytes;
  }
  return [...out, part].join("\r\n");
}

function nextDay(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
}

/** Four calendar reminders that work even when this website is closed. */
export function buildCalendar(employee: Employee, lang: Lang) {
  const t = dict[lang].probation;
  const stamp = `${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`;
  const events = PERIODS.flatMap((period) => {
    const due = dueDate(employee.startDate, period);
    const title = escape(`${t.calendarTitle} – ${t.periods[period]} – ${employee.name[lang]}`);
    return [
      "BEGIN:VEVENT",
      `UID:${employee.id}-${period}@probation.local`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(due)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(due))}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${escape(employee.department[lang])}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "TRIGGER:PT8H",
      `DESCRIPTION:${title}`,
      "END:VALARM",
      "END:VEVENT",
    ];
  });
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Training//Probation//EN", ...events, "END:VCALENDAR", ""]
    .map(fold)
    .join("\r\n");
}

export function downloadCalendar(employee: Employee, lang: Lang) {
  const url = URL.createObjectURL(new Blob([buildCalendar(employee, lang)], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `probation-${employee.startDate}.ics`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
