import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/content/projects";
import { ui } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";
import { ProjectDiagram, ProjectVisual } from "./ProjectVisual";

const t = ui.project;

function Repository({ repo, locale }: { repo: Project["repo"]; locale: Locale }) {
  if (repo.isPublic) {
    return (
      <dd>
        <a href={repo.url} className="link inline-flex items-center gap-1 font-semibold">
          {t.viewRepo[locale]}
          <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </dd>
    );
  }
  const [owner, name] = repo.label.split("/");
  return (
    <>
      <dd className="font-semibold break-words">
        {owner}/<wbr />
        {name}
      </dd>
      <dd className="flex items-center gap-1.5 text-[0.95rem]">
        <Lock size={14} aria-hidden="true" />
        {t.privateRepo[locale]}
      </dd>
    </>
  );
}

export function ProjectPage({ project, locale }: { project: Project; locale: Locale }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const moreImages = project.images.slice(1);

  return (
    <article>
      <header className="wrap pt-10 pb-12 lg:pb-16">
        <Link
          href={localePath(locale, "/#projects")}
          className="link inline-flex items-center gap-2 font-semibold"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          {t.back[locale]}
        </Link>
        <h1
          className="mt-10 max-w-[16ch] text-[clamp(2.75rem,7vw,5.5rem)] leading-none font-bold tracking-[-0.04em]"
        >
          {project.name}
        </h1>
        <p className="mt-8 max-w-[40rem] text-[clamp(1.25rem,2vw,1.6rem)] leading-normal text-muted">
          {project.summary[locale]}
        </p>
        {project.live && (
          <a
            href={project.live.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid mt-8"
          >
            {t.visit[locale]}: {project.live.label}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </header>

      <div className="wrap">
        <dl className="grid gap-x-10 gap-y-6 border-t border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-muted">{ui.projects.role[locale]}</dt>
            <dd className="font-semibold">{project.role[locale]}</dd>
            <dd className="text-[0.95rem]">{project.context[locale]}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.period[locale]}</dt>
            <dd className="font-semibold">{project.period[locale]}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.stack[locale]}</dt>
            <dd className="font-semibold">{project.stack.join(", ")}</dd>
          </div>
          <div>
            <dt className="text-muted">{t.repository[locale]}</dt>
            <Repository repo={project.repo} locale={locale} />
          </div>
        </dl>

        <ProjectVisual project={project} locale={locale} detail />

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:py-24">
          <section>
            <h2 className="text-2xl font-bold">{t.problem[locale]}</h2>
            <p className="mt-4 max-w-[34rem] text-lg">{project.problem[locale]}</p>
          </section>
          <section>
            <h2 className="text-2xl font-bold">{t.goal[locale]}</h2>
            <p className="mt-4 max-w-[34rem] text-lg">{project.goal[locale]}</p>
          </section>
        </div>

        <section className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-12">
          <h2 className="text-3xl font-bold tracking-tight lg:col-span-4">{t.contributions[locale]}</h2>
          <ul className="lg:col-span-8">
            {project.contributions.map((item) => (
              <li key={item.title.en} className="border-b border-line py-6 first:pt-0">
                <h3 className="text-xl font-bold">{item.title[locale]}</h3>
                <p className="mt-2 max-w-[40rem] text-lg text-muted">{item.body[locale]}</p>
              </li>
            ))}
          </ul>
        </section>

        {project.images.length > 0 && project.visual && (
          <div className="pt-16">
            <ProjectDiagram project={project} locale={locale} interactive />
          </div>
        )}

        <section className="grid gap-4 py-16 lg:grid-cols-12 lg:gap-12">
          <h2 className="text-xl font-bold lg:col-span-4">
            {(project.isTeam ? t.teamScope : t.scope)[locale]}
          </h2>
          <p className="max-w-[40rem] text-lg lg:col-span-8">{project.scope[locale]}</p>
        </section>

        {moreImages.length > 0 && (
          <section className="pb-20">
            <h2 className="text-3xl font-bold tracking-tight">{t.screenshots[locale]}</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {moreImages.map((image) => (
                <Image
                  key={image.src}
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt[locale]}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="h-auto w-full rounded-2xl border border-line"
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <Link
        href={localePath(locale, `/projects/${next.slug}`)}
        className="block-sage block py-12 lg:py-16"
      >
        <span className="wrap flex items-end justify-between gap-6">
          <span>
            <span className="block text-muted">{t.next[locale]}</span>
            <span
              className="mt-2 block font-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight font-bold tracking-tight"
            >
              {next.name}
            </span>
          </span>
          <ArrowRight className="size-8 shrink-0 lg:size-14" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
