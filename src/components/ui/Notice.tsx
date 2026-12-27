import type { ReactNode } from "react";

export function Notice({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-lg bg-gold-soft p-4 text-gold-ink ${className}`}>{children}</div>;
}
