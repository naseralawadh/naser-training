import { notFound } from "next/navigation";
import { LiveSummary } from "@/components/home/LiveSummary";
import { ModuleRow } from "@/components/home/ModuleRow";
import { YearTimeline } from "@/components/home/YearTimeline";
import { ButtonLink } from "@/components/ui/Button";
import { dict, isLang } from "@/lib/dict";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang];
  return (
    <>
      <section className="bg-brand-dark text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight text-balance sm:text-5xl sm:leading-tight">{t.home.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">{t.home.lead}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink look="gold" href={`/${lang}/probation`}>{t.home.start}</ButtonLink>
            <ButtonLink look="onDark" href={`/${lang}/advisor`}>{t.home.searchLaw}</ButtonLink>
          </div>
          <div className="mt-12"><YearTimeline lang={lang} /></div>
        </div>
      </section>
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <LiveSummary lang={lang} />
        <h2 className="sr-only">{t.home.screens}</h2>
        <ul className="mt-6 border-t border-line">
          {(["probation", "advisor", "onboarding", "sources"] as const).map((key) => (
            <ModuleRow key={key} href={`/${lang}/${key}`} title={t.nav[key]} text={t.home[key]} action={t.home.open} />
          ))}
        </ul>
      </div>
    </>
  );
}
