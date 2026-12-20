import { Check, Minus } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/content/projects";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";
import { EmailReader } from "./EmailReader";

const t = ui.visuals;

const Stem = () => <span aria-hidden="true" className="mx-auto block h-5 w-px bg-muted" />;

function XpFlow({ locale }: { locale: Locale }) {
  const box = "rounded-lg border border-muted px-1 sm:px-2 py-3 text-center leading-snug";
  const result = "rounded-lg bg-accent px-2 py-3 text-center text-on-accent";
  return (
    <div className="text-sm font-semibold sm:text-[0.95rem]">
      <ul className="grid grid-cols-3 gap-2 sm:gap-4">
        {t.xpSources.map((source) => (
          <li key={source.en} className="flex flex-col">
            <span className={`${box} flex flex-1 items-center justify-center`}>{source[locale]}</span>
            <Stem />
          </li>
        ))}
      </ul>
      <p className="rounded-lg bg-ink px-4 py-4 text-center text-lg text-paper">{t.xpCheck[locale]}</p>
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <div>
          <Stem />
          <p className={`${box} border-dashed font-normal`}>{t.xpReject[locale]}</p>
        </div>
        <div>
          <Stem />
          <p className={box}>{t.xpAccept[locale]}</p>
          <Stem />
          <p className={result}>{t.xpStudent[locale]}</p>
          <Stem />
          <p className={result}>{t.xpGroup[locale]}</p>
        </div>
      </div>
    </div>
  );
}

function VoterStates({ locale }: { locale: Locale }) {
  return (
    <ul>
      {t.voterStates.map((state) => (
        <li
          key={state.label.en}
          className={`flex items-center justify-between gap-4 border-t px-3 py-3 ${
            state.canVote ? "rounded-lg border-accent bg-accent text-on-accent" : "border-line"
          }`}
        >
          <span className="text-lg font-semibold">{state.label[locale]}</span>
          <span
            className={`flex shrink-0 items-center gap-2 text-[0.95rem] ${state.canVote ? "" : "text-muted"}`}
          >
            {(state.canVote ? t.voterCan : t.voterCannot)[locale]}
            {state.canVote ? <Check size={18} aria-hidden="true" /> : <Minus size={18} aria-hidden="true" />}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Responses({ locale }: { locale: Locale }) {
  return (
    <ul>
      {t.responses.map((response) => (
        <li
          key={response.code}
          className="grid grid-cols-[auto_1fr] items-center gap-x-6 border-t border-line py-4"
        >
          <span
            className={`text-4xl font-extrabold tracking-tight ${response.code === "200" ? "text-accent" : ""}`}
          >
            {response.code}
          </span>
          <span>
            <span className="block font-semibold">{response.body[locale]}</span>
            <span className="text-[0.95rem] text-muted">
              {t.responsesSession[locale]}: {response.id}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}

const captions = {
  xp: t.xpCaption,
  email: t.emailCaption,
  voter: t.voterCaption,
  responses: t.responsesCaption,
};

/** Shows the first screenshot. Until a project has one, a diagram of Nailah's part stands in. */
export function ProjectVisual({
  project,
  locale,
  detail = false,
}: {
  project: Project;
  locale: Locale;
  detail?: boolean;
}) {
  const image = project.images[0];
  if (image) {
    return (
      <Image
        src={image.src}
        width={image.width}
        height={image.height}
        alt={image.alt[locale]}
        preload={detail}
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="aspect-[16/10] w-full rounded-xl border border-line object-cover object-top"
      />
    );
  }

  return <ProjectDiagram project={project} locale={locale} interactive={detail} />;
}

export function ProjectDiagram({
  project,
  locale,
  interactive,
}: {
  project: Project;
  locale: Locale;
  interactive: boolean;
}) {
  if (!project.visual) return null;
  return (
    <figure className="rounded-2xl bg-raised p-5 sm:p-8">
      <figcaption className="mb-6 text-[0.95rem] text-muted">{captions[project.visual][locale]}</figcaption>
      {project.visual === "xp" && <XpFlow locale={locale} />}
      {project.visual === "email" && <EmailReader locale={locale} interactive={interactive} />}
      {project.visual === "voter" && <VoterStates locale={locale} />}
      {project.visual === "responses" && <Responses locale={locale} />}
    </figure>
  );
}
