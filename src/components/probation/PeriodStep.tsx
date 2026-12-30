import { Badge, type Tone } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { type PeriodStatus, formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import type { Lang, PeriodNo } from "@/lib/types";

const tones: Record<PeriodStatus, Tone> = { done: "ok", due: "danger", soon: "gold", scheduled: "neutral" };
const bars: Record<PeriodStatus, string> = { done: "border-ok", due: "border-danger", soon: "border-gold", scheduled: "border-line" };

interface Props {
  lang: Lang;
  period: PeriodNo;
  status: PeriodStatus;
  due: string;
  open: boolean;
  readOnly: boolean;
  onOpen: () => void;
}

export function PeriodStep({ lang, period, status, due, open, readOnly, onOpen }: Props) {
  const t = dict[lang].probation;
  return (
    <li className={`flex min-w-0 flex-col items-start gap-1 border-t-4 pt-3 ${bars[status]}`}>
      <span className="font-semibold">{t.periods[period]}</span>
      <span className="text-sm text-muted">{formatDate(due, lang)}</span>
      <Badge tone={tones[status]}>{t.status[status]}</Badge>
      {(readOnly ? status === "done" : status !== "scheduled") && (
        <Button look={status === "due" ? "primary" : "quiet"} className="mt-1" aria-expanded={open} aria-label={`${status === "done" ? t.view : t.evaluate}: ${t.periods[period]}`} onClick={onOpen}>
          {status === "done" ? t.view : t.evaluate}
        </Button>
      )}
    </li>
  );
}
