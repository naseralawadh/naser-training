import Link from "next/link";
import { SourceLink } from "@/components/ui/SourceLink";
import { sourceList } from "@/data/sourceList";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function Coverage({ lang }: { lang: Lang }) {
  const t = dict[lang].advisor;
  return (
    <section className="mt-12 grid gap-8 border-t border-line pt-8 md:grid-cols-2">
      <div>
        <h2 className="mb-3 text-xl font-bold">{t.coverageTitle}</h2>
        <ul className="list-disc space-y-2 ps-5">{t.coverage.map((line) => <li key={line}>{line}</li>)}</ul>
      </div>
      <div>
        <h2 className="mb-3 text-xl font-bold">{t.sourcesTitle}</h2>
        <ul className="space-y-2">
          {sourceList.slice(0, 3).map((s) => <li key={s.id}><SourceLink href={s.href}>{s.name[lang]}</SourceLink></li>)}
        </ul>
        <Link href={`/${lang}/sources`} className="mt-2 flex min-h-11 items-center font-semibold text-brand underline underline-offset-4">
          {t.allSources}
        </Link>
      </div>
    </section>
  );
}
