import { SourceLink } from "@/components/ui/SourceLink";
import { sources } from "@/data/sources";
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
          <li><SourceLink href={sources.legislationSearch}>{t.sourceSearch}</SourceLink></li>
          <li><SourceLink href={sources.lawAndRegulation}>{t.sourceLaw}</SourceLink></li>
          <li><SourceLink href={sources.encyclopedia}>{t.sourceBook}</SourceLink></li>
        </ul>
      </div>
    </section>
  );
}
