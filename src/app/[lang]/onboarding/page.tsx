import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssistantChat } from "@/components/onboarding/AssistantChat";
import { FormLibrary } from "@/components/onboarding/FormLibrary";
import { GuideTopic } from "@/components/onboarding/GuideTopic";
import { ShortLeaveTable } from "@/components/onboarding/ShortLeaveTable";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Topic } from "@/data/guide";
import { dict, isLang } from "@/lib/dict";

const TOPICS: Topic[] = ["probation", "evaluation", "rights", "duties"];

export async function generateMetadata({ params }: PageProps<"/[lang]/onboarding">): Promise<Metadata> {
  const { lang } = await params;
  return { title: dict[isLang(lang) ? lang : "ar"].onboarding.title };
}

export default async function OnboardingPage({ params }: PageProps<"/[lang]/onboarding">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].onboarding;
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 print:p-0">
      <div className="print:hidden">
        <PageHeader title={t.title} lead={t.lead} />
        <AssistantChat lang={lang} />
        <ShortLeaveTable lang={lang} />
        <h2 className="mt-14 mb-5 text-2xl font-bold">{t.topicsTitle}</h2>
        <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
          {TOPICS.map((topic) => <GuideTopic key={topic} lang={lang} topic={topic} />)}
        </div>
      </div>
      <FormLibrary lang={lang} />
    </div>
  );
}
