"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dict } from "@/lib/dict";
import { useEmployeeState } from "@/lib/store";
import type { Lang } from "@/lib/types";

const pages = [
  { key: "home", path: "" },
  { key: "probation", path: "/probation" },
  { key: "advisor", path: "/advisor" },
  { key: "onboarding", path: "/onboarding" },
  { key: "sources", path: "/sources" },
  { key: "profile", path: "/profile" },
] as const;

export function NavLinks({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const { status } = useEmployeeState();
  const signedIn = status === "ready" || status === "failed";
  return (
    <nav aria-label={dict[lang].menu} className="min-w-0">
      <ul className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap">
        {pages.filter(({ key }) => key !== "profile" || signedIn).map(({ key, path }) => {
          const href = `/${lang}${path}`;
          const active = pathname === href;
          return (
            <li key={key}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center justify-center rounded-lg px-3 text-center font-medium ${active ? "bg-brand text-white" : "text-ink hover:bg-brand-soft"}`}
              >
                {dict[lang].nav[key]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
