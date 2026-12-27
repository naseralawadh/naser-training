import type { ReactNode } from "react";

const tones = {
  neutral: "bg-paper text-muted",
  brand: "bg-brand-soft text-brand-dark",
  gold: "bg-gold-soft text-gold-ink",
  ok: "bg-ok-soft text-ok",
  danger: "bg-danger-soft text-danger",
};
export type Tone = keyof typeof tones;

export function Badge({ tone = "neutral", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-sm font-medium ${tones[tone]}`}>{children}</span>
  );
}
