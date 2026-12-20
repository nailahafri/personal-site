import type { Metadata } from "next";
import { Document } from "@/components/Document";
import { ui } from "@/content/ui";

export const metadata: Metadata = { title: ui.notFound.title.en, robots: { index: false } };

/** One static page serves every unknown URL, so it speaks both languages. */
export default function GlobalNotFound() {
  const t = ui.notFound;
  return (
    <Document locale="en">
      <div className="wrap grid gap-14 py-24 lg:grid-cols-2 lg:py-40">
        <div>
          <h1 className="heading">{t.title.en}</h1>
          <p className="mt-5 text-lg text-muted">{t.body.en}</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- needs a full page load */}
          <a href="/" className="btn btn-solid mt-8">
            {t.home.en}
          </a>
        </div>
        <div lang="id">
          <p className="heading">{t.title.id}</p>
          <p className="mt-5 text-lg text-muted">{t.body.id}</p>
          <a href="/id" className="btn btn-line mt-8">
            {t.home.id}
          </a>
        </div>
      </div>
    </Document>
  );
}
