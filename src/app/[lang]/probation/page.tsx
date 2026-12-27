import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EmployeeForm } from "@/components/probation/EmployeeForm";
import { EmployeeList } from "@/components/probation/EmployeeList";
import { ReminderPanel } from "@/components/probation/ReminderPanel";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { dict, isLang } from "@/lib/dict";

export async function generateMetadata({ params }: PageProps<"/[lang]/probation">): Promise<Metadata> {
  const { lang } = await params;
  return { title: dict[isLang(lang) ? lang : "ar"].probation.title };
}

export default async function ProbationPage({ params }: PageProps<"/[lang]/probation">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].probation;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <PageHeader title={t.title} lead={t.lead} />
      <Notice className="mb-8">
        {t.legal}{" "}
        <Link href={{ pathname: `/${lang}/advisor`, query: { q: "المادة 13 النظام" } }} className="font-semibold underline underline-offset-4">
          {t.legalLink}
        </Link>
      </Notice>
      <div className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <EmployeeForm lang={lang} />
          <ReminderPanel lang={lang} />
        </div>
        <section id="employees" className="min-w-0 scroll-mt-4">
          <h2 className="mb-4 text-2xl font-bold">{t.listTitle}</h2>
          <EmployeeList lang={lang} />
        </section>
      </div>
    </div>
  );
}
