import type { ReactNode } from "react";

export function SourceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-medium text-brand underline underline-offset-4 hover:text-brand-dark">
      {children} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">↗</span>
    </a>
  );
}
