import type { Localized } from "@/lib/i18n";

export type ProjectVisualKey = "xp" | "email" | "voter" | "responses";

export type ProjectImage = { src: string; width: number; height: number; alt: Localized };

export type Project = {
  slug: string;
  name: string;
  isTeam: boolean;
  period: Localized;
  context: Localized;
  summary: Localized;
  problem: Localized;
  goal: Localized;
  role: Localized;
  contributions: { title: Localized; body: Localized }[];
  /** What was not Nailah's work, or what the project does not do. */
  scope: Localized;
  stack: string[];
  /** Set isPublic to true once a repository is opened: the page then shows a real link. */
  repo: { label: string; url: string; isPublic: boolean };
  /** The deployed website, when there is one. */
  live?: { label: string; url: string };
  visual?: ProjectVisualKey;
  images: ProjectImage[];
};

const shot = (file: string, en: string, id: string, width = 1360, height = 850): ProjectImage => ({
  src: `/images/${file}`,
  width,
  height,
  alt: { en, id },
});

/** The carousel follows this order, strongest first. */
export const projects: Project[] = [
  {
    slug: "pplk-itera-2026",
    name: "PPLK ITERA 2026",
    isTeam: true,
    period: { en: "Jun – Aug 2026", id: "Jun – Agu 2026" },
    context: { en: "Team project, campus orientation", id: "Proyek tim, orientasi kampus" },
    summary: {
      en: "The system behind ITERA's orientation for new students. I built its XP system and the API for an interactive map and crossword game.",
      id: "Sistem di balik orientasi mahasiswa baru ITERA. Saya membangun sistem XP serta API untuk permainan peta interaktif dan teka-teki silangnya.",
    },
    problem: {
      en: "Orientation runs over many days, with attendance, groups, tasks and games all happening at once. Committee members need one place to follow it, and new students need a reason to keep taking part.",
      id: "Orientasi berlangsung berhari-hari, dengan presensi, kelompok, tugas, dan permainan yang berjalan bersamaan. Panitia butuh satu tempat untuk memantaunya, dan mahasiswa baru butuh alasan untuk terus ikut serta.",
    },
    goal: {
      en: "Reward participation fairly across the whole event, and give group companions a clear view of the students they look after.",
      id: "Memberi penghargaan atas partisipasi secara adil sepanjang acara, dan memberi pendamping kelompok gambaran yang jelas tentang mahasiswa yang mereka dampingi.",
    },
    role: { en: "Backend staff", id: "Staff Sub Divisi Backend" },
    contributions: [
      {
        title: { en: "One service for every XP source", id: "Satu service untuk semua sumber XP" },
        body: {
          en: "I designed the tables for student and group XP and a central service that handles attendance, crossword and redeem-code rewards. Each grant is logged so the same reward cannot be claimed twice, and group totals are recalculated from their members.",
          id: "Saya merancang tabel XP mahasiswa dan kelompok serta service terpusat yang menangani hadiah dari presensi, teka-teki silang, dan redeem code. Setiap pemberian XP dicatat supaya hadiah yang sama tidak bisa diklaim dua kali, dan total kelompok dihitung ulang dari anggotanya.",
        },
      },
      {
        title: { en: "Swarnakata API", id: "API Swarnakata" },
        body: {
          en: "Swarnakata is the interactive map and Nusantara crossword. I built its controllers, request validation, response format and role-based access.",
          id: "Swarnakata adalah peta interaktif dan teka-teki silang Nusantara. Saya membangun controller, validasi request, format response, dan pembatasan akses berdasarkan role.",
        },
      },
      {
        title: { en: "Tests that guard the answers", id: "Pengujian yang menjaga kunci jawaban" },
        body: {
          en: "I wrote feature tests in Pest, including checks that the crossword answers never appear in an API response.",
          id: "Saya menulis feature test dengan Pest, termasuk pengecekan bahwa kunci jawaban tidak pernah muncul di response API.",
        },
      },
      {
        title: { en: "Companion dashboards", id: "Dashboard pendamping" },
        body: {
          en: "I developed the dashboard endpoints for the Daplok and Mentor roles, who each accompany a group. They bring together attendance, group and task data from separate modules.",
          id: "Saya mengembangkan endpoint dashboard untuk role Daplok dan Mentor, yang menyatukan data presensi, kelompok, dan tugas dari modul-modul berbeda.",
        },
      },
      {
        title: { en: "Cross-module debugging", id: "Debugging lintas modul" },
        body: {
          en: "Before the event I traced and fixed bugs in attendance, groups and authentication together with the team.",
          id: "Menjelang acara, saya menelusuri dan memperbaiki bug pada presensi, kelompok, dan autentikasi bersama tim.",
        },
      },
    ],
    scope: {
      en: "The interface, the remaining modules and the deployment were handled by other members. Teammates also extended the XP and Swarnakata modules.",
      id: "Antarmuka, modul lainnya, dan deployment dikerjakan anggota lain. Rekan tim juga ikut mengembangkan modul XP dan Swarnakata.",
    },
    stack: ["Laravel 11", "PHP", "PostgreSQL", "Pest", "Inertia.js", "React", "TypeScript", "Tailwind CSS"],
    live: { label: "pplkitera.com", url: "https://pplkitera.com" },
    repo: {
      label: "PPLK-ITERA/PPLK-ITERA-2026",
      url: "https://github.com/PPLK-ITERA/PPLK-ITERA-2026",
      isPublic: false,
    },
    visual: "xp",
    images: [
      shot(
        "pplk-home.png",
        "Home page of PPLK ITERA 2026 with the event title above a view of the campus gate",
        "Beranda PPLK ITERA 2026 dengan judul acara di atas pemandangan gerbang kampus",
        1600,
        758,
      ),
    ],
  },
  {
    slug: "kexpo-itera-2026",
    name: "K-EXPO ITERA 2026",
    isTeam: true,
    period: { en: "Sep – Nov 2026", id: "Sep – Nov 2026" },
    context: { en: "Team project, student expo", id: "Proyek tim, expo kemahasiswaan" },
    summary: {
      en: "A visitor portal for ITERA's student expo. I built the onboarding step that recognises who is signing in from their email address.",
      id: "Portal pengunjung untuk expo kemahasiswaan ITERA. Saya membangun tahap onboarding yang mengenali siapa yang masuk dari alamat emailnya.",
    },
    problem: {
      en: "The expo welcomes ITERA students and the general public. Both sign in with Google, but the committee needs different details from each group.",
      id: "Expo ini terbuka untuk mahasiswa ITERA dan masyarakat umum. Keduanya masuk lewat Google, tetapi panitia membutuhkan data yang berbeda dari tiap kelompok.",
    },
    goal: {
      en: "Ask each visitor only for what is missing, and work out the rest automatically.",
      id: "Hanya menanyakan data yang belum ada kepada pengunjung, dan mengisi sisanya secara otomatis.",
    },
    role: { en: "Backend staff", id: "Staff Sub Divisi Backend" },
    contributions: [
      {
        title: { en: "Visitor detection", id: "Deteksi tipe pengunjung" },
        body: {
          en: "The email domain decides whether a visitor is an ITERA student or a member of the public. For students, the student number (NIM) is read from the address.",
          id: "Domain email menentukan apakah pengunjung adalah mahasiswa ITERA atau masyarakat umum. Untuk mahasiswa, NIM dibaca langsung dari alamat emailnya.",
        },
      },
      {
        title: { en: "Profile completion endpoint", id: "Endpoint pelengkapan profil" },
        body: {
          en: "PATCH /auth/complete-profile requires a study programme from students and an institution from public visitors.",
          id: "PATCH /auth/complete-profile mewajibkan program studi untuk mahasiswa dan instansi untuk pengunjung umum.",
        },
      },
      {
        title: { en: "Database migrations", id: "Migrasi database" },
        body: {
          en: "I wrote the up and down SQL migrations for the new profile fields, adjusted the user model and kept the API documentation in step.",
          id: "Saya menulis migrasi SQL up dan down untuk field profil baru, menyesuaikan model user, dan memperbarui dokumentasi API.",
        },
      },
      {
        title: { en: "Visitor QR page", id: "Halaman QR pengunjung" },
        body: {
          en: "On the frontend I added the visitor's QR code page, with the expo logo inside the code. The logo's size is capped so phones can still scan it.",
          id: "Di sisi frontend, saya menambahkan halaman QR code pengunjung dengan logo expo di tengahnya. Ukuran logo dibatasi supaya kode tetap bisa dipindai ponsel.",
        },
      },
    ],
    scope: {
      en: "The Google sign-in flow, the booth and scanning features, most of the frontend and the deployment were built by other members.",
      id: "Alur login Google, fitur stand dan pemindaian, sebagian besar frontend, serta deployment dibangun oleh anggota lainnya.",
    },
    stack: ["Go", "Gin", "GORM", "PostgreSQL", "Google OAuth 2.0", "Swagger", "React", "TypeScript"],
    live: { label: "kmhexpoitera.com", url: "https://kmhexpoitera.com" },
    repo: {
      label: "Kemahasiswaan-Expo-ITERA/KEXPO-ITERA-2026",
      url: "https://github.com/Kemahasiswaan-Expo-ITERA/KEXPO-ITERA-2026",
      isPublic: false,
    },
    visual: "email",
    images: [
      shot(
        "kexpo-home.png",
        "Home page of K-EXPO ITERA 2026, a space-themed menu of cards for the expo sections",
        "Beranda K-EXPO ITERA 2026, menu bertema luar angkasa berisi kartu untuk setiap bagian expo",
        1600,
        758,
      ),
    ],
  },
  {
    slug: "pemira-km-itera-2026",
    name: "PEMIRA KM ITERA 2026",
    isTeam: true,
    period: { en: "Nov – Dec 2026", id: "Nov – Des 2026" },
    context: { en: "Team project, student election", id: "Proyek tim, pemilihan raya" },
    summary: {
      en: "The e-voting system for ITERA's student president election. I worked on the landing page and on showing voters clearly where they stand.",
      id: "Sistem e-voting untuk pemilihan Presiden Mahasiswa KM ITERA. Saya mengerjakan landing page dan tampilan yang menjelaskan status pemilih.",
    },
    problem: {
      en: "A voter may be waiting for validation, inactive, already graduated or not registered at all. If the page does not say which, they cannot know what to do next.",
      id: "Seorang pemilih bisa saja belum tervalidasi, tidak aktif, sudah lulus, atau tidak terdaftar. Kalau halamannya tidak menjelaskan yang mana, pemilih tidak tahu harus melakukan apa.",
    },
    goal: {
      en: "Present the candidates well on any screen and make each voter status easy to understand, without changing how voting itself works.",
      id: "Menampilkan kandidat dengan baik di semua ukuran layar dan membuat setiap status pemilih mudah dipahami, tanpa mengubah cara kerja pemungutan suaranya.",
    },
    role: { en: "Development staff, frontend", id: "Staff Sub Divisi Development, frontend" },
    contributions: [
      {
        title: { en: "Landing page", id: "Landing page" },
        body: {
          en: "I turned the team's Figma design into a responsive page for mobile, tablet and desktop, with a hero and candidate cards.",
          id: "Saya menerjemahkan desain Figma tim menjadi halaman responsif untuk mobile, tablet, dan desktop, lengkap dengan hero dan kartu kandidat.",
        },
      },
      {
        title: { en: "Sign-in states", id: "State saat login" },
        body: {
          en: "The sign-in bar covers loading, redirecting and error, so voters can tell what is happening.",
          id: "Bar login mencakup kondisi loading, pengalihan, dan error, sehingga pemilih tahu apa yang sedang terjadi.",
        },
      },
      {
        title: { en: "Voter status and candidate cards", id: "Status pemilih dan kartu kandidat" },
        body: {
          en: "I updated the status labels and the candidate cards on the voting page while leaving the voting logic untouched.",
          id: "Saya memperbarui label status dan kartu kandidat di halaman voting tanpa menyentuh logika pemungutan suaranya.",
        },
      },
    ],
    scope: {
      en: "I worked on the interface. The encryption, ballot handling, check-in, admin and results pages were built by other members.",
      id: "Bagian saya adalah antarmuka. Enkripsi, pemrosesan surat suara, check-in, admin, dan halaman hasil dibangun oleh anggota lainnya.",
    },
    stack: ["Next.js 15", "TypeScript", "React", "Tailwind CSS", "Figma"],
    live: { label: "pemira.km.itera.ac.id", url: "https://pemira.km.itera.ac.id" },
    repo: {
      label: "leeclza/pemira-km-2026",
      url: "https://github.com/leeclza/pemira-km-2026",
      isPublic: false,
    },
    visual: "voter",
    images: [
      shot(
        "pemira-home.png",
        "PEMIRA KM ITERA 2026 home page with the election headline and a sign-in button",
        "Beranda PEMIRA KM ITERA 2026 dengan judul pemilihan dan tombol masuk",
        1600,
        758,
      ),
    ],
  },
  {
    slug: "perpus65",
    name: "PERPUS65",
    isTeam: false,
    period: { en: "Mar – May 2024", id: "Mar – Mei 2024" },
    context: { en: "Vocational school project", id: "Proyek masa SMK" },
    summary: {
      en: "A library system for my vocational school, SMKN 65 Jakarta. It covers books, members, loans, returns and printed reports.",
      id: "Sistem perpustakaan untuk sekolah saya, SMKN 65 Jakarta. Isinya mencakup data buku, anggota, peminjaman, pengembalian, dan laporan cetak.",
    },
    problem: {
      en: "Keeping library records by hand makes it hard to see which books are out, who has them and when they came back.",
      id: "Pencatatan perpustakaan secara manual menyulitkan petugas untuk melihat buku mana yang sedang dipinjam, siapa peminjamnya, dan kapan dikembalikan.",
    },
    goal: {
      en: "Move the library's daily work into one web application, with separate access for members and staff.",
      id: "Memindahkan pekerjaan harian perpustakaan ke satu aplikasi web, dengan akses terpisah untuk anggota dan petugas.",
    },
    role: { en: "Developer", id: "Developer" },
    contributions: [
      {
        title: { en: "Two kinds of login", id: "Dua jenis login" },
        body: {
          en: "Members and staff sign in through separate guards. On the staff side, only admins can manage books, categories, members and staff accounts. Librarians handle loans, returns and reports.",
          id: "Anggota dan petugas masuk lewat guard yang berbeda. Di sisi petugas, hanya admin yang bisa mengelola buku, kategori, anggota, dan akun petugas. Pustakawan menangani peminjaman, pengembalian, dan laporan.",
        },
      },
      {
        title: { en: "Loans and returns", id: "Peminjaman dan pengembalian" },
        body: {
          en: "Recording a loan marks that copy as unavailable. Returning it fills in the date and makes the copy available again.",
          id: "Saat peminjaman dicatat, eksemplar buku ditandai tidak tersedia. Saat dikembalikan, tanggalnya terisi dan buku tersedia lagi.",
        },
      },
      {
        title: { en: "Records and reports", id: "Data dan laporan" },
        body: {
          en: "I built create, edit and delete screens for the main records, plus a loan report that downloads as a PDF.",
          id: "Saya membuat halaman tambah, ubah, dan hapus untuk data utama, serta laporan peminjaman yang bisa diunduh sebagai PDF.",
        },
      },
    ],
    scope: {
      en: "Loans are entered by library staff, and members can view the books they have borrowed. The screenshots use sample data.",
      id: "Peminjaman dicatat oleh petugas perpustakaan, dan anggota dapat melihat buku yang dipinjamnya. Tangkapan layar memakai data contoh.",
    },
    stack: ["Laravel 10", "PHP", "MySQL", "Blade", "Tailwind CSS", "Flowbite", "DomPDF"],
    repo: {
      label: "nailahafri/usk_naila",
      url: "https://github.com/nailahafri/usk_naila",
      isPublic: true,
    },
    images: [
      shot(
        "perpus65-dashboard.png",
        "PERPUS65 admin dashboard with totals for staff, members, books, categories, loans and returns",
        "Dashboard admin PERPUS65 berisi jumlah petugas, anggota, buku, kategori, peminjaman, dan pengembalian",
      ),
      shot(
        "perpus65-returns.png",
        "PERPUS65 returns page listing loans, with a button to return books still on loan",
        "Halaman pengembalian PERPUS65 berisi daftar pinjaman, dengan tombol untuk mengembalikan buku yang masih dipinjam",
      ),
      shot(
        "perpus65-report.png",
        "PERPUS65 report page with returned loans and a print button",
        "Halaman laporan PERPUS65 berisi pinjaman yang sudah kembali dan tombol cetak",
      ),
    ],
  },
  {
    slug: "igt-tpb-2026",
    name: "Informatics Goes To TPB",
    isTeam: true,
    period: { en: "Oct – Nov 2026", id: "Okt – Nov 2026" },
    context: { en: "Team project, student gathering", id: "Proyek tim, gathering mahasiswa" },
    summary: {
      en: "A web system for the Informatics student association's first gathering with new students. I worked on the attendance session API.",
      id: "Sistem web untuk gathering pertama Himpunan Mahasiswa Informatika bersama mahasiswa baru. Saya mengerjakan API sesi absensi.",
    },
    problem: {
      en: "Group companions need to see who has attended each session, but only for the groups they are responsible for.",
      id: "Pendamping kelompok perlu melihat siapa saja yang hadir di tiap sesi, tetapi hanya untuk kelompok yang mereka dampingi.",
    },
    goal: {
      en: "Give Daplok and Mentor accounts a dependable list of open sessions and member attendance.",
      id: "Menyediakan daftar sesi yang dibuka dan kehadiran anggota yang bisa diandalkan untuk akun Daplok dan Mentor.",
    },
    role: { en: "Backend staff", id: "Staff Sub Divisi Backend" },
    contributions: [
      {
        title: { en: "Attendance session API", id: "API sesi absensi" },
        body: {
          en: "I worked on the endpoints that list open sessions and show each member's attendance for a session. Companions only receive data for their own groups.",
          id: "Saya mengerjakan endpoint daftar sesi yang dibuka dan status kehadiran tiap anggota per sesi. Pendamping hanya menerima data kelompoknya sendiri.",
        },
      },
      {
        title: { en: "Predictable errors", id: "Penanganan error yang konsisten" },
        body: {
          en: "An invalid ID returns 400 and a session that does not exist returns 404, in the team's shared response format. I also documented the contract for the frontend.",
          id: "ID yang tidak valid menghasilkan 400 dan sesi yang tidak ditemukan menghasilkan 404, mengikuti format response tim. Saya juga menulis dokumentasi kontraknya untuk frontend.",
        },
      },
    ],
    scope: {
      en: "My part was one module. The project setup, QR scanning, tasks and interface were built by other members.",
      id: "Bagian saya adalah satu modul. Setup proyek, pemindaian QR, tugas, dan antarmuka dibangun oleh anggota lainnya.",
    },
    stack: ["Next.js 15", "TypeScript", "Prisma", "MySQL", "Auth.js"],
    repo: {
      label: "nordbyte25/igt_tpb_2026",
      url: "https://github.com/nordbyte25/igt_tpb_2026",
      isPublic: false,
    },
    visual: "responses",
    images: [
      shot(
        "igt-home.png",
        "Home page of Informatics Goes to TPB with the event title and buttons to search a group",
        "Beranda Informatics Goes to TPB dengan judul acara dan tombol untuk mencari kelompok",
        1440,
        1024,
      ),
    ],
  },
  {
    slug: "rentaru",
    name: "Rentaru",
    isTeam: false,
    period: { en: "Jan – May 2024", id: "Jan – Mei 2024" },
    context: { en: "Group project, vocational school", id: "Proyek kelompok, masa SMK" },
    summary: {
      en: "A vehicle rental website with a price list, user accounts and an online booking form.",
      id: "Website penyewaan kendaraan dengan daftar harga, akun pengguna, dan formulir pemesanan online.",
    },
    problem: {
      en: "Renting a vehicle usually starts with the same questions: what is available, what it costs per day and how to book it.",
      id: "Menyewa kendaraan biasanya dimulai dari pertanyaan yang sama: apa yang tersedia, berapa harga per harinya, dan bagaimana cara memesannya.",
    },
    goal: {
      en: "Answer those questions on one site and let signed-in customers send a booking.",
      id: "Menjawab pertanyaan itu di satu situs dan memungkinkan pelanggan yang sudah login untuk mengirim pesanan.",
    },
    role: { en: "Developer, whole website", id: "Developer, seluruh website" },
    contributions: [
      {
        title: { en: "Vehicle price list", id: "Daftar harga kendaraan" },
        body: {
          en: "Vehicles come from the database with their daily price, seats, luggage, doors and transmission.",
          id: "Data kendaraan diambil dari database, lengkap dengan harga per hari, jumlah penumpang, bagasi, pintu, dan transmisi.",
        },
      },
      {
        title: { en: "Accounts and booking", id: "Akun dan pemesanan" },
        body: {
          en: "Customers register and sign in before booking. The form works out the total from the rental dates and stores the booking.",
          id: "Pelanggan mendaftar dan login sebelum memesan. Formulir menghitung total harga dari tanggal sewa, lalu menyimpan pesanan.",
        },
      },
    ],
    scope: {
      en: "I built the website myself, while my groupmates worked on other parts such as the proposal, slides and presentation. The page design is adapted from a ready-made HTML template. The version on GitHub covers the customer side only.",
      id: "Websitenya saya kerjakan sendiri, sedangkan teman sekelompok mengerjakan bagian lain seperti proposal, PPT, dan presentasi. Desain halamannya diadaptasi dari template HTML yang sudah ada. Versi di GitHub baru mencakup sisi pelanggan.",
    },
    stack: ["Laravel 10", "PHP", "MySQL", "Blade", "Bootstrap", "JavaScript"],
    repo: {
      label: "nailahafri/rentaru",
      url: "https://github.com/nailahafri/rentaru",
      isPublic: true,
    },
    images: [
      shot(
        "rentaru-pricelist.png",
        "Rentaru price list showing cars with daily price and specifications",
        "Daftar harga Rentaru berisi mobil dengan harga per hari dan spesifikasinya",
      ),
      shot("rentaru-home.png", "Rentaru home page", "Halaman beranda Rentaru"),
      shot(
        "rentaru-booking.png",
        "Rentaru booking form with customer details, dates and total price",
        "Formulir pemesanan Rentaru berisi data pelanggan, tanggal, dan total harga",
      ),
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
