import { Badge, type Tone } from "@/components/ui/Badge";
import { dict } from "@/lib/dict";
import type { Lang, LeaveStatus as Status } from "@/lib/types";

const tones: Record<Status, Tone> = { pending: "gold", approved: "ok", rejected: "danger" };

export function LeaveStatus({ lang, status }: { lang: Lang; status: Status }) {
  return <Badge tone={tones[status]}>{dict[lang].probation.shortLeave.status[status]}</Badge>;
}
