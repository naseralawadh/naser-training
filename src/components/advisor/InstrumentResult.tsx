import { SourceLink } from "@/components/ui/SourceLink";
import { dict } from "@/lib/dict";
import type { Instrument, Lang } from "@/lib/types";

interface Props {
  lang: Lang;
  instrument: Instrument;
  onArticle: (query: string) => void;
}

export function InstrumentResult({ lang, instrument, onArticle }: Props) {
  const t = dict[lang].advisor;
  const short = dict[lang].onboarding;
  return (
    <li className="py-4">
      <p lang="ar" dir="rtl" className="font-medium">{instrument.kind} رقم {instrument.n} لسنة {instrument.y}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 text-sm">
        <span className="text-muted">{t.changed}:</span>
        {instrument.articles.map(({ doc, no }) => (
          <button key={`${doc}${no}`} type="button" className="min-h-11 text-brand underline underline-offset-4" onClick={() => onArticle(`المادة ${no.split(" ")[0]} ${doc === "law" ? "القانون" : "النظام"}`)}>
            {doc === "law" ? short.lawShort : short.regShort} <bdi>{no}</bdi>
          </button>
        ))}
        {instrument.href && <SourceLink href={instrument.href}>{t.readText}</SourceLink>}
      </div>
    </li>
  );
}
