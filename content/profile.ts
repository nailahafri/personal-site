import type { Localized } from "@/lib/i18n";

type Photo = { src: string; width: number; height: number; alt: Localized };

export const profile = {
  name: "Nailah Afri Ramadhani",
  email: "nailah.125140178@student.itera.ac.id",
  github: { label: "github.com/nailahafri", url: "https://github.com/nailahafri" },
  linkedin: {
    label: "linkedin.com/in/nailah-afri-ramadhani",
    url: "https://www.linkedin.com/in/nailah-afri-ramadhani/",
  },
  cv: "/Nailah-Afri-Ramadhani-CV.pdf",
  /**
   * To add a portrait, put the file in public/images and replace null with
   * { src: "/images/nailah.jpg", width: 1200, height: 1500, alt: { en: "...", id: "..." } }
   * It then appears in the About section.
   */
  photo: null as Photo | null,
};
