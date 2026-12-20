import type { Localized } from "@/lib/i18n";

export type Experience = {
  org: string;
  role: Localized;
  period: Localized;
  body: Localized;
  projectSlug?: string;
};

export type ExperienceGroup = { title: Localized; items: Experience[] };

/** Newest first. Periods and roles follow the CV. */
export const experienceGroups: ExperienceGroup[] = [
  {
    title: { en: "Building systems", id: "Membangun sistem" },
    items: [
      {
        org: "PEMIRA KM ITERA 2026",
        role: { en: "Development staff", id: "Staff Sub Divisi Development" },
        period: { en: "Nov – Dec 2026", id: "Nov – Des 2026" },
        body: {
          en: "Developed the responsive landing page and voter status views for the student election.",
          id: "Mengembangkan landing page responsif dan tampilan status pemilih untuk pemilihan raya mahasiswa.",
        },
        projectSlug: "pemira-km-itera-2026",
      },
      {
        org: "Informatics Goes To TPB 2026",
        role: { en: "Backend staff", id: "Staff Sub Divisi Backend" },
        period: { en: "Oct – Nov 2026", id: "Okt – Nov 2026" },
        body: {
          en: "Worked on the attendance API for group companions, with access limited to their own groups.",
          id: "Mengerjakan API absensi untuk pendamping kelompok, dengan akses terbatas pada kelompoknya sendiri.",
        },
        projectSlug: "igt-tpb-2026",
      },
      {
        org: "Kemahasiswaan EXPO 2026",
        role: { en: "Backend staff", id: "Staff Sub Divisi Backend" },
        period: { en: "Sep – Nov 2026", id: "Sep – Nov 2026" },
        body: {
          en: "Developed visitor onboarding in Go: automatic visitor types, profile completion and the migrations behind them.",
          id: "Mengembangkan onboarding pengunjung dengan Go: tipe pengunjung otomatis, pelengkapan profil, dan migrasi database di baliknya.",
        },
        projectSlug: "kexpo-itera-2026",
      },
      {
        org: "PPLK ITERA 2026",
        role: { en: "Backend staff", id: "Staff Sub Divisi Backend" },
        period: { en: "Jun – Aug 2026", id: "Jun – Agu 2026" },
        body: {
          en: "Built the XP system, the Swarnakata game API and companion dashboards for new-student orientation.",
          id: "Membangun sistem XP, API permainan Swarnakata, dan dashboard pendamping untuk orientasi mahasiswa baru.",
        },
        projectSlug: "pplk-itera-2026",
      },
    ],
  },
  {
    title: { en: "Working with people", id: "Bekerja dengan orang" },
    items: [
      {
        org: "Humas Teknik Informatika ITERA",
        role: { en: "Public relations intern", id: "Staff Magang" },
        period: { en: "Oct 2026 – present", id: "Okt 2026 – sekarang" },
        body: {
          en: "Drafting publications that document the study programme's activities, achievements and agenda.",
          id: "Menyusun draf publikasi yang mendokumentasikan kegiatan, pencapaian, dan agenda program studi.",
        },
      },
      {
        org: "Himpunan Mahasiswa Informatika",
        role: {
          en: "Cadre programme, prospective junior member",
          id: "Peserta Kaderisasi / Calon Anggota Muda",
        },
        period: { en: "Apr 2026 – present", id: "Apr 2026 – sekarang" },
        body: {
          en: "Training in leadership, organisation management and the student association's core values.",
          id: "Mengikuti pembinaan kepemimpinan, manajemen organisasi, dan pengenalan nilai-nilai dasar himpunan.",
        },
      },
      {
        org: "Clash of Generation 2026",
        role: { en: "Public relations staff", id: "Staff Divisi Humas" },
        period: { en: "May 2026", id: "Mei 2026" },
        body: {
          en: "Kept the committee and outside parties in touch for a mini soccer event, and helped spread event information.",
          id: "Menjadi penghubung panitia dan pihak eksternal pada ajang mini soccer, serta membantu menyebarluaskan informasi acara.",
        },
      },
      {
        org: "First Meet Teknik Informatika 2025",
        role: { en: "Field coordination staff", id: "Staff Koordinator Lapangan" },
        period: { en: "Sep 2025", id: "Sep 2025" },
        body: {
          en: "Coordinated my cohort's first gathering on the ground, keeping it on schedule with the other divisions.",
          id: "Mengoordinasikan pertemuan pertama angkatan saya di lapangan agar berjalan sesuai rundown, bersama divisi lain.",
        },
      },
    ],
  },
];
