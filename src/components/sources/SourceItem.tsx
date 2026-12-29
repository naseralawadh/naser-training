import { SourceLink } from "@/components/ui/SourceLink";
import type { SourceEntry } from "@/data/sourceList";
import { formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function SourceItem({ lang, source }: { lang: Lang; source: SourceEntry }) {
  const t = dict[lang].sources;
  const facts = [
    [t.used, source.used[lang]],
    [t.covers, source.covers[lang]],
    [t.checked, formatDate(source.checked, lang)],
  ];
  return (
    <li className="grid gap-x-8 gap-y-3 py-6 md:grid-cols-[17rem_1fr]">
      <div className="min-w-0">
        <h3 className="text-lg font-bold">{source.name[lang]}</h3>
        <SourceLink href={source.href}>{t.visit}</SourceLink>
      </div>
      <dl className="grid min-w-0 gap-2">
        {facts.map(([label, value]) => (
          <div key={label} className="sm:grid sm:grid-cols-[8rem_1fr] sm:gap-4">
            <dt className="text-muted">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </li>
  );
}
