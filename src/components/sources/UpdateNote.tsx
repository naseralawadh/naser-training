import { Badge } from "@/components/ui/Badge";
import { Notice } from "@/components/ui/Notice";
import { SourceLink } from "@/components/ui/SourceLink";
import type { ArticleUpdate } from "@/data/updates";
import { formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function UpdateNote({ lang, update, className }: { lang: Lang; update: ArticleUpdate; className?: string }) {
  const t = dict[lang].sources;
  return (
    <Notice className={className}>
      <p className="flex flex-wrap items-center gap-2">
        <Badge tone={update.status === "inForce" ? "ok" : "neutral"}>{t[update.status]}</Badge>
        <span>{update.status === "inForce" && t.issued} {formatDate(update.date, lang)}</span>
      </p>
      <p className="mt-2">{update.text[lang]}</p>
      <SourceLink href={update.href}>{t.readSource}</SourceLink>
    </Notice>
  );
}
