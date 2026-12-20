"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function CopyEmail({ email, locale }: { email: string; locale: Locale }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  const label = { idle: ui.contact.copy, copied: ui.contact.copied, failed: ui.contact.copyFailed }[state];

  return (
    <button type="button" onClick={copy} className="btn btn-line">
      {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span aria-live="polite">{label[locale]}</span>
    </button>
  );
}
