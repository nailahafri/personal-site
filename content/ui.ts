import type { Localized } from "@/lib/i18n";

const l = (en: string, id: string): Localized => ({ en, id });

export const nav = [
  { id: "about", label: l("About", "Tentang") },
  { id: "projects", label: l("Projects", "Proyek") },
  { id: "skills", label: l("Skills", "Keahlian") },
  { id: "experience", label: l("Experience", "Pengalaman") },
  { id: "journey", label: l("Journey", "Perjalanan") },
  { id: "contact", label: l("Contact", "Kontak") },
];

export const ui = {
  meta: {
    title: l(
      "Nailah Afri Ramadhani, Informatics student at ITERA",
      "Nailah Afri Ramadhani, mahasiswa Teknik Informatika ITERA",
    ),
    description: l(
      "Portfolio of Nailah Afri Ramadhani, an Informatics student at Institut Teknologi Sumatera who builds web systems for campus events and student organisations.",
      "Portofolio Nailah Afri Ramadhani, mahasiswa Teknik Informatika Institut Teknologi Sumatera yang membangun sistem web untuk acara kampus dan organisasi mahasiswa.",
    ),
  },
  skip: l("Skip to content", "Lewati ke konten"),
  mainNav: l("Main", "Utama"),
  openMenu: l("Open menu", "Buka menu"),
  closeMenu: l("Close menu", "Tutup menu"),
  toggleTheme: l("Switch between light and dark", "Ganti mode terang atau gelap"),
  switchLanguage: l("Ganti ke bahasa Indonesia", "Switch to English"),

  hero: {
    badge: l("Class of 2025", "Angkatan 2025"),
    ticker: [
      l("Informatics student", "Mahasiswa Informatika"),
      l("Web systems", "Sistem web"),
      l("Backend", "Backend"),
      l("Student organisations", "Organisasi mahasiswa"),
      l("Still learning", "Masih belajar"),
    ],
    greeting: l("Hi, I'm", "Halo, saya"),
    tagline: l("Still learning. Building anyway.", "Masih belajar. Tetap membangun."),
    status: l(
      "Informatics student at Institut Teknologi Sumatera",
      "Mahasiswa Teknik Informatika, Institut Teknologi Sumatera",
    ),
    body: l(
      "I build web systems for campus events and student organisations, mostly on the backend. The ones I like best make somebody's work a little easier.",
      "Saya membangun sistem web untuk acara kampus dan organisasi mahasiswa, kebanyakan di sisi backend. Yang paling saya suka adalah sistem yang membuat pekerjaan orang lain sedikit lebih mudah.",
    ),
    projects: l("See my projects", "Lihat proyek saya"),
    contact: l("Get in touch", "Hubungi saya"),
  },

  about: {
    title: l("About me", "Tentang saya"),
    lead: l(
      "Trying something new used to make me doubt myself. Now I say yes first and work the rest out with the people around me.",
      "Dulu mencoba hal baru sering membuat saya ragu. Sekarang saya berani bilang ya dulu, lalu mencari jalannya bersama orang-orang di sekitar saya.",
    ),
    body: l(
      "Most of what I know came from building with a team. I'm still early in this, and I want to make technology that is useful to the people who use it.",
      "Sebagian besar yang saya bisa datang dari kerja tim. Perjalanan saya masih di awal, dan saya ingin membuat teknologi yang berguna bagi penggunanya.",
    ),
    educationTitle: l("Education", "Pendidikan"),
    education: [
      {
        name: "Institut Teknologi Sumatera",
        detail: l("Informatics, since August 2025", "Teknik Informatika, sejak Agustus 2025"),
      },
      {
        name: "SMKN 65 Jakarta",
        detail: l(
          "Software engineering, July 2021 – May 2024",
          "Rekayasa Perangkat Lunak, Juli 2021 – Mei 2024",
        ),
      },
    ],
    cv: l("Download CV (PDF, in Indonesian)", "Unduh CV (PDF)"),
  },

  projects: {
    title: l("Projects", "Proyek"),
    intro: l(
      "From a school library in 2024 to systems built for campus events in 2026. For team projects, each page says which part was mine.",
      "Dari perpustakaan sekolah di tahun 2024 sampai sistem untuk acara kampus di tahun 2026. Untuk proyek tim, setiap halaman menjelaskan bagian yang saya kerjakan.",
    ),
    previous: l("Previous project", "Proyek sebelumnya"),
    next: l("Next project", "Proyek berikutnya"),
    pause: l("Pause the slideshow", "Jeda slide otomatis"),
    play: l("Play the slideshow", "Putar slide otomatis"),
    read: l("Read the project", "Baca proyek ini"),
    role: l("Role", "Peran"),
  },

  experience: {
    title: l("Experience", "Pengalaman"),
    viewProject: l("See the project", "Lihat proyeknya"),
  },

  journey: {
    title: l("The journey so far", "Perjalanan sejauh ini"),
  },

  skills: {
    title: l("Skills & tools", "Keahlian & tools"),
    other: l("Other skills", "Keahlian lain"),
  },

  beyond: {
    title: l("Beyond code", "Di luar kode"),
    lead: l(
      "Joining in came first. The confidence followed.",
      "Berani ikut dulu. Percaya dirinya menyusul.",
    ),
    items: [
      {
        title: l("Organisation", "Organisasi"),
        body: l(
          "In the Informatics student association's cadre programme I'm learning how an organisation is led and kept running.",
          "Lewat kaderisasi Himpunan Mahasiswa Informatika, saya belajar bagaimana sebuah organisasi dipimpin dan dijalankan.",
        ),
      },
      {
        title: l("Collaboration", "Kolaborasi"),
        body: l(
          "At First Meet I worked on the ground with other divisions to keep the day on schedule. Before PPLK, I did the same kind of work with a development team, one bug at a time.",
          "Di First Meet saya bekerja di lapangan bersama divisi lain agar acara berjalan sesuai rundown. Menjelang PPLK, saya melakukan hal serupa bersama tim pengembang, satu bug demi satu bug.",
        ),
      },
      {
        title: l("Communication", "Komunikasi"),
        body: l(
          "At Clash of Generation I was a link between the committee and outside parties. Now I draft publications for my study programme.",
          "Di Clash of Generation saya menjadi penghubung panitia dengan pihak eksternal. Sekarang saya menyusun draf publikasi untuk program studi.",
        ),
      },
      {
        title: l("Learning", "Belajar"),
        body: l(
          "In 2026 I worked in Laravel, then Go, then Next.js, because each team needed something different. Being new to something is no longer a reason to say no.",
          "Di tahun 2026 saya bekerja dengan Laravel, lalu Go, lalu Next.js, karena kebutuhan tiap tim berbeda. Belum pernah mencoba bukan lagi alasan untuk menolak.",
        ),
      },
    ],
  },

  contact: {
    title: l("Let's talk", "Mari berbincang"),
    body: l(
      "If you have a project, a committee or an idea that could use another pair of hands, I'd be glad to hear about it.",
      "Kalau kamu punya proyek, kepanitiaan, atau ide yang butuh tambahan tenaga, saya senang mendengarnya.",
    ),
    write: l("Write me an email", "Kirim email"),
    copy: l("Copy address", "Salin alamat"),
    copied: l("Address copied", "Alamat disalin"),
    copyFailed: l("Couldn't copy. Select the address above.", "Gagal menyalin. Blok alamat di atas."),
  },

  footer: {
    rights: l("All rights reserved", "Hak cipta dilindungi"),
    top: l("Back to top", "Kembali ke atas"),
  },

  project: {
    back: l("All projects", "Semua proyek"),
    problem: l("The need", "Kebutuhan"),
    goal: l("The goal", "Tujuan"),
    contributions: l("What I worked on", "Yang saya kerjakan"),
    scope: l("Worth knowing", "Perlu diketahui"),
    teamScope: l("What others built", "Yang dikerjakan anggota lain"),
    period: l("Period", "Periode"),
    stack: l("Technology", "Teknologi"),
    repository: l("Repository", "Repository"),
    privateRepo: l("Private team repository", "Repository privat milik tim"),
    visit: l("Visit website", "Kunjungi website"),
    viewRepo: l("View on GitHub", "Lihat di GitHub"),
    screenshots: l("Screenshots", "Tangkapan layar"),
    next: l("Next project", "Proyek berikutnya"),
  },

  notFound: {
    title: l("This page isn't here", "Halaman ini tidak ada"),
    body: l("The link may be old or mistyped.", "Tautannya mungkin sudah lama atau salah ketik."),
    home: l("Go to the homepage", "Ke beranda"),
  },

  visuals: {
    xpCaption: l("How taking part becomes XP", "Bagaimana partisipasi menjadi XP"),
    xpSources: [
      l("Attendance", "Presensi"),
      l("Crossword", "Teka-teki silang"),
      l("Redeem code", "Redeem code"),
    ],
    xpCheck: l("Already claimed?", "Sudah diklaim?"),
    xpReject: l("Yes: rejected", "Ya: ditolak"),
    xpAccept: l("No: logged and added", "Belum: dicatat dan ditambahkan"),
    xpStudent: l("Student XP", "XP mahasiswa"),
    xpGroup: l("Group XP", "XP kelompok"),

    emailCaption: l("What an email address tells the portal", "Yang dibaca portal dari alamat email"),
    emailTry: l(
      "Try an address. It stays in your browser.",
      "Coba sebuah alamat. Datanya tetap di browser kamu.",
    ),
    emailLabel: l("Email address", "Alamat email"),
    emailType: l("Visitor", "Pengunjung"),
    emailStudent: l("ITERA student", "Mahasiswa ITERA"),
    emailPublic: l("General public", "Masyarakat umum"),
    emailNim: l("Student number", "NIM"),
    emailNone: l("None", "Tidak ada"),
    emailAsks: l("Still needed", "Masih ditanyakan"),
    emailProgramme: l("Study programme", "Program studi"),
    emailInstitution: l("Institution", "Instansi"),
    emailUseStudent: l("Student example", "Contoh mahasiswa"),
    emailUsePublic: l("Public example", "Contoh umum"),

    voterCaption: l("Every status a voter can see", "Semua status yang bisa dilihat pemilih"),
    voterStates: [
      { label: l("Not registered", "Tidak terdaftar"), canVote: false },
      { label: l("Inactive", "Tidak aktif"), canVote: false },
      { label: l("Graduated", "Sudah lulus"), canVote: false },
      { label: l("Awaiting validation", "Belum tervalidasi"), canVote: false },
      { label: l("Validated", "Tervalidasi"), canVote: true },
      { label: l("Already voted", "Sudah memilih"), canVote: false },
    ],
    voterCan: l("Can vote", "Bisa memilih"),
    voterCannot: l("Can't vote", "Tidak bisa memilih"),

    responsesCaption: l("What the attendance endpoint answers", "Jawaban endpoint absensi"),
    responses: [
      { id: "abc", code: "400", body: l("Invalid ID", "ID tidak valid") },
      { id: "9999", code: "404", body: l("Session not found", "Sesi tidak ditemukan") },
      { id: "1", code: "200", body: l("Members of your own group", "Anggota kelompok sendiri") },
    ],
    responsesSession: l("Session ID", "ID sesi"),
  },
};
