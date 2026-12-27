import { ArticleRefs } from "@/components/ui/ArticleRefs";
import { type Topic, guide } from "@/data/guide";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function GuideTopic({ lang, topic }: { lang: Lang; topic: Topic }) {
  return (
    <section className="min-w-0">
      <h3 className="mb-1 text-xl font-bold text-brand">{dict[lang].onboarding.topics[topic]}</h3>
      {guide.filter((entry) => entry.topic === topic).map((entry) => (
        <details key={entry.id} className="group border-b border-line">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 font-medium [&::-webkit-details-marker]:hidden">
            {entry.question[lang]}
            <span aria-hidden="true" className="text-xl text-brand group-open:rotate-45">+</span>
          </summary>
          <div className="pb-3">
            <p>{entry.answer[lang]}</p>
            <ArticleRefs lang={lang} refs={entry.refs} />
          </div>
        </details>
      ))}
    </section>
  );
}
