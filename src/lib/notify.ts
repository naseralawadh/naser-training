"use client";

import { useSyncExternalStore } from "react";
import type { Lang } from "./types";

export type AlertPermission = NotificationPermission | "unsupported";
const listeners = new Set<() => void>();

export const alertPermission = (): AlertPermission =>
  "Notification" in window ? Notification.permission : "unsupported";

export async function askForAlerts() {
  if ("Notification" in window) await Notification.requestPermission();
  listeners.forEach((notify) => notify());
}

export function showAlert(title: string, body: string, lang: Lang, tag: string, onOpen?: () => void) {
  try {
    const alert = new Notification(title, { body, lang, tag, dir: lang === "ar" ? "rtl" : "ltr", requireInteraction: true });
    alert.onclick = () => {
      window.focus();
      onOpen?.();
      alert.close();
    };
  } catch {
    // Some phones only allow alerts from installed apps. The banner still shows.
  }
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  window.addEventListener("focus", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("focus", notify);
  };
}

/** Null on the server. */
export const usePermission = () => useSyncExternalStore(subscribe, alertPermission, () => null);
