"use client";

import { useId, useState } from "react";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

const STUDENT_DOMAIN = "student.itera.ac.id";
const STUDENT_EXAMPLE = `nama.123456789@${STUDENT_DOMAIN}`;
const PUBLIC_EXAMPLE = "nama@example.com";

/** Same rules as the K-EXPO backend: the domain sets the type, the last dotted part is the NIM. */
function readEmail(value: string) {
  const [local, domain = ""] = value.trim().split("@");
  if (domain.toLowerCase() !== STUDENT_DOMAIN) return { student: false, nim: undefined };
  const dot = local.lastIndexOf(".");
  return { student: true, nim: dot === -1 ? undefined : local.slice(dot + 1) || undefined };
}

export function EmailReader({ locale, interactive }: { locale: Locale; interactive: boolean }) {
  const [email, setEmail] = useState(STUDENT_EXAMPLE);
  const inputId = useId();
  const t = ui.visuals;
  const { student, nim } = readEmail(email);

  const rows = [
    [t.emailType, student ? t.emailStudent[locale] : t.emailPublic[locale]],
    [t.emailNim, nim ?? t.emailNone[locale]],
    [t.emailAsks, student ? t.emailProgramme[locale] : t.emailInstitution[locale]],
  ] as const;

  return (
    <div>
      {interactive ? (
        <>
          <label htmlFor={inputId} className="text-[0.95rem]">
            {t.emailTry[locale]}
          </label>
          <input
            id={inputId}
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="mt-2 w-full border-b-2 border-ink bg-transparent py-2 text-base font-semibold sm:text-2xl"
          />
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
            <button type="button" className="link py-1" onClick={() => setEmail(STUDENT_EXAMPLE)}>
              {t.emailUseStudent[locale]}
            </button>
            <button type="button" className="link py-1" onClick={() => setEmail(PUBLIC_EXAMPLE)}>
              {t.emailUsePublic[locale]}
            </button>
          </div>
        </>
      ) : (
        <p className="text-base font-semibold sm:text-2xl">
          nama.
          <span className="bg-accent px-1 text-on-accent">123456789</span>
          <wbr />@<span className="border-b-2 border-accent">{STUDENT_DOMAIN}</span>
        </p>
      )}
      <dl className="mt-8" aria-live={interactive ? "polite" : undefined}>
        {rows.map(([term, value]) => (
          <div key={term.en} className="flex justify-between gap-6 border-t border-line py-3">
            <dt className="text-muted">{term[locale]}</dt>
            <dd className="text-right font-semibold break-all">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
