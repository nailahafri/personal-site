import { profile } from "@/content/profile";
import { ui } from "@/content/ui";
import type { Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-8 text-[0.95rem] sm:flex-row sm:items-center sm:justify-between">
        <p>{profile.name}, 2026</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li>
            <a className="link" href={profile.github.url}>GitHub</a>
          </li>
          <li>
            <a className="link" href={profile.linkedin.url}>LinkedIn</a>
          </li>
          <li>
            <a className="link" href="#main">{ui.footer.top[locale]}</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
