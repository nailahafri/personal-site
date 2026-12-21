import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { experienceGroups } from "@/content/experience";
import { journey } from "@/content/journey";
import { profile } from "@/content/profile";
import { projects, type Project } from "@/content/projects";
import { otherSkills, skillGroups } from "@/content/skills";
import { ui } from "@/content/ui";
import { localePath, type Locale } from "@/lib/i18n";
import { CopyEmail } from "./CopyEmail";
import { ProjectCarousel } from "./ProjectCarousel";
import { BrandIcon } from "./BrandIcon";
import { ProjectVisual } from "./ProjectVisual";
import { Burst, Sparkle, Squiggle, Ticker } from "./Shapes";
import { SkillLogo } from "./SkillLogo";
import { TypingName } from "./TypingName";

type Props = { locale: Locale };

const projectPath = (locale: Locale, slug: string) => localePath(locale, `/projects/${slug}`);

function Hero({ locale }: Props) {
  const t = ui.hero;
  return (
    <div>
      <div className="wrap flex min-h-[calc(100svh-7.75rem)] flex-col justify-center overflow-hidden py-6 lg:py-4">
        <h1 className="sr-only">
          {t.greeting[locale]} {profile.name}
        </h1>
        {/* The shapes sit in rows of their own, so the longest name never runs into them. */}
        <div className="mb-2 flex items-end justify-between gap-4">
          <span aria-hidden="true" className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-tight font-medium tracking-tight">
            {t.greeting[locale]}
          </span>
          <span aria-hidden="true" className="mb-4 ml-auto hidden gap-3 text-rose lg:mr-16 lg:flex">
            <Sparkle className="size-7" />
            <Sparkle className="size-7" />
            <Sparkle className="size-7" />
          </span>
          <Burst className="relative size-26 shrink-0 rotate-[-8deg] text-base leading-tight sm:size-36 sm:text-xl lg:size-34 lg:text-xl">
            {t.badge[locale]}
          </Burst>
        </div>
        <div aria-hidden="true" className="font-display">
          <TypingName />
        </div>
        <div aria-hidden="true" className="mt-3 flex items-center justify-between">
          <Squiggle className="w-48 text-rose sm:w-60" />
          <Sparkle className="mr-12 hidden size-10 text-accent lg:block" />
        </div>
        <div className="mt-4 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight font-semibold tracking-tight">
              {t.tagline[locale]}
            </p>
            <p className="mt-3 max-w-[38rem] text-lg leading-normal text-muted">
              <strong className="font-semibold text-ink">{t.status[locale]}.</strong> {t.body[locale]}
            </p>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn btn-solid">
                {t.projects[locale]}
                <ArrowDown size={18} aria-hidden="true" />
              </a>
              <a href="#contact" className="btn btn-line">
                {t.contact[locale]}
              </a>
            </div>
            <p className="mt-5 flex gap-6">
              <a className="link inline-flex items-center gap-2" href={profile.github.url}>
                <BrandIcon name="github" />
                GitHub
              </a>
              <a className="link inline-flex items-center gap-2" href={profile.linkedin.url}>
                <BrandIcon name="linkedin" />
                LinkedIn
              </a>
            </p>
          </div>
        </div>
      </div>
      <Ticker words={t.ticker.map((word) => word[locale])} />
    </div>
  );
}

function About({ locale }: Props) {
  const t = ui.about;
  const { photo } = profile;
  return (
    <section id="about" className="section">
      <div className="wrap grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="heading">{t.title[locale]}</h2>
          {photo && (
            <Image
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt[locale]}
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="mt-8 h-auto w-full rounded-3xl"
            />
          )}
        </div>
        <div className="lg:col-span-8">
          <p className="font-display text-[clamp(1.5rem,2.6vw,2.1rem)] leading-[1.3] font-medium tracking-tight">
            {t.lead[locale]}
          </p>
          <p className="mt-5 max-w-[40rem] text-lg text-muted">{t.body[locale]}</p>
          <h3 className="sr-only">{t.educationTitle[locale]}</h3>
          <ul className="mt-9 grid gap-5 sm:grid-cols-2">
            {t.education.map((school) => (
              <li key={school.name} className="border-l-2 border-accent pl-4">
                <span className="block font-semibold">{school.name}</span>
                <span className="text-muted">{school.detail[locale]}</span>
              </li>
            ))}
          </ul>
          <a href={profile.cv} download className="btn btn-line mt-9">
            <Download size={18} aria-hidden="true" />
            {t.cv[locale]}
          </a>
        </div>
      </div>
    </section>
  );
}

function Skills({ locale }: Props) {
  const t = ui.skills;
  return (
    <section id="skills" className="section bg-surface">
      <div className="wrap">
        <h2 className="heading">{t.title[locale]}</h2>
        <div className="mt-12 space-y-14">
          {skillGroups.map((group) => (
            <div key={group.title.en}>
              <h3 className="text-xl font-semibold">{group.title[locale]}</h3>
              <ul className="mt-6 grid grid-cols-3 gap-x-3 gap-y-7 sm:grid-cols-6">
                {group.items.map((skill) => (
                  <li key={skill.name} className="flex flex-col items-center text-center">
                    <SkillLogo logo={skill.logo} />
                    <span className="mt-3 text-[0.95rem] font-medium">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="text-xl font-semibold">{t.other[locale]}</h3>
            <p className="mt-3 text-lg text-muted">{otherSkills.map((skill) => skill[locale]).join(", ")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectSlide({ project, locale }: { project: Project; locale: Locale }) {
  const t = ui.projects;
  return (
    <article className="grid h-full content-start gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:content-stretch lg:gap-10 lg:p-10">
      <div className="flex flex-col justify-center lg:col-span-7">
        <ProjectVisual project={project} locale={locale} />
      </div>
      <div className="flex flex-col justify-center lg:col-span-5">
        <p className="text-muted">
          {project.context[locale]}, <span className="whitespace-nowrap">{project.period[locale]}</span>
        </p>
        <h3 className="mt-2 text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.06] font-bold tracking-tight">
          {project.name}
        </h3>
        <p className="mt-5 text-lg">{project.summary[locale]}</p>
        <dl className="mt-6 space-y-1">
          <div className="flex gap-2">
            <dt className="text-muted">{t.role[locale]}:</dt>
            <dd className="font-semibold">{project.role[locale]}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted">{ui.project.stack[locale]}:</dt>
            <dd className="font-semibold">{project.stack.slice(0, 4).join(", ")}</dd>
          </div>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3 self-start">
          <Link
            href={projectPath(locale, project.slug)}
            aria-label={`${t.read[locale]}: ${project.name}`}
            className="btn btn-solid"
          >
            {t.read[locale]}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          {project.live && (
            <a
              href={project.live.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${ui.project.visit[locale]}: ${project.live.label}`}
              className="btn btn-line"
            >
              {ui.project.visit[locale]}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects({ locale }: Props) {
  const t = ui.projects;
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <ProjectCarousel
          names={projects.map((project) => project.name)}
          labels={{ region: t.title[locale], previous: t.previous[locale], next: t.next[locale], pause: t.pause[locale], play: t.play[locale] }}
          heading={
            <div>
              <h2 className="heading">{t.title[locale]}</h2>
              <p className="mt-3 max-w-[38rem] text-lg leading-normal text-muted">{t.intro[locale]}</p>
            </div>
          }
        >
          {projects.map((project) => (
            <ProjectSlide key={project.slug} project={project} locale={locale} />
          ))}
        </ProjectCarousel>
      </div>
    </section>
  );
}

function ExperienceSection({ locale }: Props) {
  const t = ui.experience;
  return (
    <section id="experience" className="section border-t border-line">
      <div className="wrap">
        <h2 className="heading">{t.title[locale]}</h2>
        <div className="mt-12 grid gap-16 lg:grid-cols-2">
          {experienceGroups.map((group) => (
            <div key={group.title.en}>
              <h3 className="text-2xl font-semibold tracking-tight">{group.title[locale]}</h3>
              <ol className="mt-8 ml-1.5 border-l border-line">
                {group.items.map((item) => (
                  <li key={item.org} className="relative pb-10 pl-8 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="absolute top-2 -left-[7px] size-[13px] rounded-full border-2 border-accent bg-pop"
                    />
                    <p className="text-[0.95rem] text-muted">{item.period[locale]}</p>
                    <h4 className="mt-0.5 font-display text-xl font-semibold">{item.org}</h4>
                    <p className="font-medium">{item.role[locale]}</p>
                    <p className="mt-2 max-w-[34rem] text-muted">{item.body[locale]}</p>
                    {item.projectSlug && (
                      <Link
                        href={projectPath(locale, item.projectSlug)}
                        aria-label={`${t.viewProject[locale]}: ${item.org}`}
                        className="link mt-2 inline-block font-semibold"
                      >
                        {t.viewProject[locale]}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey({ locale }: Props) {
  return (
    <section id="journey" className="section border-t border-line">
      <div className="wrap">
        <h2 className="heading">{ui.journey.title[locale]}</h2>
        <ol className="mt-12 grid gap-x-6 gap-y-10 lg:grid-cols-[1fr_1fr_1fr_1.1fr_1.35fr]">
          {journey.map((step) => (
            <li key={step.year} className="border-l-2 border-accent pl-5 lg:border-t-2 lg:border-l-0 lg:pt-6 lg:pl-0">
              <p className="font-display text-4xl leading-none font-bold tracking-tight text-accent">{step.year}</p>
              <h3 className="mt-4 text-xl leading-snug font-semibold">{step.title[locale]}</h3>
              <p className="mt-2 max-w-[34rem] text-muted">{step.body[locale]}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Beyond({ locale }: Props) {
  const t = ui.beyond;
  return (
    <section id="beyond" className="pb-[clamp(4.5rem,9vw,8rem)]">
      <div className="wrap">
        <div className="block-sage rounded-3xl p-6 sm:p-10 lg:p-14">
          <h2 className="heading">{t.title[locale]}</h2>
          <p className="mt-4 font-display text-[clamp(1.35rem,2.4vw,1.9rem)] leading-snug font-medium text-accent">
            {t.lead[locale]}
          </p>
          <dl className="mt-12 grid gap-x-14 gap-y-10 md:grid-cols-2">
            {t.items.map((item) => (
              <div key={item.title.en}>
                <dt className="font-display text-xl font-semibold">{item.title[locale]}</dt>
                <dd className="mt-2 text-muted">{item.body[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Contact({ locale }: Props) {
  const t = ui.contact;
  const links = [
    { name: "GitHub", icon: "github", ...profile.github },
    { name: "LinkedIn", icon: "linkedin", ...profile.linkedin },
  ];
  return (
    <section id="contact" className="block-sky section">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-7">
          <h2 className="text-[clamp(3rem,8vw,6rem)] leading-none font-bold tracking-[-0.04em]">{t.title[locale]}</h2>
          <p className="mt-6 max-w-[34rem] text-lg text-muted">{t.body[locale]}</p>
          <p className="mt-8 font-semibold [overflow-wrap:anywhere] sm:text-xl">{profile.email}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-solid">
              {t.write[locale]}
            </a>
            <CopyEmail email={profile.email} locale={locale} />
          </div>
        </div>
        <ul className="lg:col-span-5">
          {links.map((link) => (
            <li key={link.name} className="border-t border-line last:border-b">
              <a
                href={link.url}
                className="flex items-center justify-between gap-4 py-5 transition-colors hover:text-accent"
              >
                <BrandIcon name={link.icon as "github" | "linkedin"} className="size-8" />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-2xl font-semibold">{link.name}</span>
                  <span className="block text-[0.95rem] break-words text-muted">{link.label}</span>
                </span>
                <ArrowUpRight className="shrink-0" size={24} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomePage({ locale }: Props) {
  return (
    <>
      <Hero locale={locale} />
      <About locale={locale} />
      <Projects locale={locale} />
      <Skills locale={locale} />
      <ExperienceSection locale={locale} />
      <Journey locale={locale} />
      <Beyond locale={locale} />
      <Contact locale={locale} />
    </>
  );
}
