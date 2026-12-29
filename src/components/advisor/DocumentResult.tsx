import { Badge } from "@/components/ui/Badge";
import { SourceLink } from "@/components/ui/SourceLink";
import { formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import type { Lang, OfficialDoc } from "@/lib/types";

export function DocumentResult({ lang, document: doc }: { lang: Lang; document: OfficialDoc }) {
  const t = dict[lang].advisor;
  const { gazette } = doc;
  return (
    <li className="py-4">
      <p lang="ar" dir="rtl" className="font-medium break-words">{doc.title}</p>
      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
        <Badge tone={doc.kind === "D" ? "brand" : "neutral"}>{t.kinds[doc.kind]}</Badge>
        {doc.n && !gazette && <span>{t.refNo}: <bdi>{doc.n}</bdi></span>}
        {doc.y && !gazette && <span>{t.year}: {doc.y}</span>}
        {doc.pages && <span>{t.pages}: {doc.pages}</span>}
        {gazette && (
          <>
            <span>{t.issue}: {gazette.issue}</span>
            <span>{t.page}: {gazette.page}</span>
            <span>{formatDate(gazette.date, lang)}</span>
          </>
        )}
        <span>{t.hosts[doc.host]}</span>
      </p>
      {gazette && <p className="mt-1 text-sm text-muted">{t.gazetteNote}</p>}
      <SourceLink href={doc.href}>{gazette ? t.openGazette : t.openDoc}</SourceLink>
    </li>
  );
}
