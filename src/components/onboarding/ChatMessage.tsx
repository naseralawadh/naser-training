import type { ReactNode } from "react";

export function ChatMessage({ from, name, children }: { from: "you" | "assistant"; name: string; children: ReactNode }) {
  const mine = from === "you";
  return (
    <li className={`flex max-w-[92%] flex-col gap-1 ${mine ? "self-end" : "self-start"}`}>
      <span className={`text-sm text-muted ${mine ? "text-end" : ""}`}>{name}</span>
      <div className={`min-w-0 rounded-xl px-4 py-3 break-words ${mine ? "bg-brand text-white" : "bg-paper"}`}>{children}</div>
    </li>
  );
}
