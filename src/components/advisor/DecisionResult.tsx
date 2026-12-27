import { Badge } from "@/components/ui/Badge";
import { dict } from "@/lib/dict";
import type { Decision, Lang } from "@/lib/types";

export function DecisionResult({ lang, decision }: { lang: Lang; decision: Decision }) {
  const t = dict[lang].advisor;
  return (
    <li className="py-4">
      <p lang="ar" dir="rtl" className="font-medium break-words">{decision.title}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
        <Badge tone={decision.t === "D" ? "brand" : "neutral"}>{decision.t === "D" ? t.decision : t.circular}</Badge>
        <span>{t.refNo}: <bdi dir="ltr">{decision.n}</bdi></span>
        <span>{t.year}: {decision.y}</span>
      </p>
    </li>
  );
}
