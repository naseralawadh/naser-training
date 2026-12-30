"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dict } from "@/lib/dict";
import { findSelf, useEmployeeState } from "@/lib/store";
import type { Lang } from "@/lib/types";

const pages = [
  { key: "home", path: "" },
  { key: "probation", path: "/probation" },
  { key: "advisor", path: "/advisor" },
  { key: "onboarding", path: "/onboarding" },
  { key: "sources", path: "/sources" },
  { key: "myLeaves", path: "/my-leaves" },
  { key: "profile", path: "/profile" },
] as const;

export function NavLinks({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const state = useEmployeeState();
  const shown = {
    profile: state.status === "ready" || state.status === "failed",
    myLeaves: state.status === "ready" && Boolean(findSelf(state.employees, state.account.email)),
  };
  return (
    <nav aria-label={dict[lang].menu} className="min-w-0">
      <ul className="grid grid-cols-2 gap-1 sm:flex sm:flex-wrap">
        {pages.filter(({ key }) => (key === "profile" || key === "myLeaves" ? shown[key] : true)).map(({ key, path }) => {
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
