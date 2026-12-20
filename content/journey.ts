import type { Localized } from "@/lib/i18n";

/** Oldest first. */
export const journey: { year: string; title: Localized; body: Localized }[] = [
  {
    year: "2021",
    title: { en: "Starting at SMKN 65", id: "Mulai di SMKN 65" },
    body: {
      en: "In July I entered vocational school in Jakarta to study software engineering.",
      id: "Bulan Juli saya masuk SMK di Jakarta dan belajar Rekayasa Perangkat Lunak.",
    },
  },
  {
    year: "2022",
    title: { en: "First public code", id: "Kode publik pertama" },
    body: {
      en: "My first repositories on GitHub were small HTML and CSS pages.",
      id: "Repository pertama saya di GitHub berisi halaman-halaman kecil dengan HTML dan CSS.",
    },
  },
  {
    year: "2024",
    title: { en: "Two complete apps", id: "Dua aplikasi utuh" },
    body: {
      en: "I built Rentaru and PERPUS65 with Laravel and MySQL, and finished school in May.",
      id: "Saya membangun Rentaru dan PERPUS65 dengan Laravel dan MySQL, lalu lulus SMK di bulan Mei.",
    },
  },
  {
    year: "2025",
    title: { en: "Informatics at ITERA", id: "Informatika di ITERA" },
    body: {
      en: "I started university in Lampung in August. In September I joined the committee for First Meet, my cohort's first gathering.",
      id: "Bulan Agustus saya mulai kuliah di Lampung. Bulan September saya ikut kepanitiaan First Meet, pertemuan pertama angkatan saya.",
    },
  },
  {
    year: "2026",
    title: { en: "Four systems, three stacks", id: "Empat sistem, tiga stack" },
    body: {
      en: "I joined the student association's cadre programme and two public relations teams. I also worked on four campus systems: PPLK in Laravel, K-EXPO in Go, and IGT and PEMIRA in Next.js.",
      id: "Saya mengikuti kaderisasi himpunan dan dua tim humas. Saya juga mengerjakan empat sistem kampus: PPLK dengan Laravel, K-EXPO dengan Go, serta IGT dan PEMIRA dengan Next.js.",
    },
  },
];
