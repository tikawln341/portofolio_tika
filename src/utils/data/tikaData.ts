export interface TikaExperience {
  title: string;
  company: string;
  description: string;
  date: string;
  type: "work" | "study";
}

export interface TikaCourse {
  name: string;
  category: string;
  description: string;
  institution: string;
}

export interface TikaProject {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  category: string;
}

export const tikaData = {
  profile: {
    name: "Tika Wulandari",
    greeting: "Hi, Folks",
    roles: [
      "Web Developer Intern",
      "Full-Stack Developer",
      "Software Engineer Intern",
      "Mobile Developer Intern",
    ],
    heroBio:
      "Saya adalah mahasiswa aktif Semester 5 D3 Sistem Informasi di Politeknik Negeri Padang. Saya berfokus merancang dan membangun solusi web end-to-end—mulai dari aplikasi e-commerce berbasis microservices hingga sistem informasi kampus—serta siap bergabung dalam Program Magang selama 4 bulan mulai Februari 2027.",
    aboutParagraphs: [
      "Saya adalah mahasiswa aktif Semester 5 Program Studi D3 Sistem Informasi, Jurusan Teknologi Informasi, Politeknik Negeri Padang (NIM: 2401162006) yang siap berkontribusi secara produktif sekaligus memperdalam keahlian praktis di lingkungan industri profesional.",
      "Memiliki fondasi kuat dalam merancang dan membangun solusi digital end-to-end—mulai dari portal informasi kegiatan, sistem layanan pengaduan, pemetaan geografis (GIS), hingga aplikasi e-commerce berbasis microservices. Berbekal etos kerja yang disiplin, kemampuan analisis masalah yang tajam, serta kecepatan beradaptasi dengan teknologi baru, saya siap bergabung dalam Program Magang mulai Februari 2027 (selama 4 bulan).",
    ],
  },

  experiences: [
    {
      title: "Full-Stack Developer — Sistem E-Commerce Microservices",
      company: "Proyek Akademik (github.com/tikawln341/mi-psdku)",
      description:
        "Membangun aplikasi e-commerce dengan 4 layanan backend independen (Node.js/Express, Laravel, Python/Flask) dan antarmuka React menggunakan MySQL, PostgreSQL, serta MongoDB. Mengintegrasikan REST API, Docker Compose, penanganan error stok/keranjang, serta snapshot harga pesanan.",
      date: "2026",
      type: "work",
    },
    {
      title: "Frontend & Backend Developer — Sistem Informasi Event Kampus",
      company: "Proyek Akademik (github.com/tikawln341/event-kampus)",
      description:
        "Membangun portal web berbasis Laravel untuk publikasi acara, manajemen jadwal, dan pendaftaran peserta kegiatan kampus dengan validasi database guna memastikan akurasi kuota peserta.",
      date: "2026",
      type: "work",
    },
    {
      title: "System Analyst & Web Developer — Sistem Pengaduan Kampus (SIMADA)",
      company: "Proyek Akademik • Politeknik Negeri Padang",
      description:
        "Menganalisis alur pelaporan dan membangun sistem aspirasi civitas akademika dengan fitur pengajuan laporan, pelacakan status tindak lanjut, dan dasbor pengelola.",
      date: "2025 - 2026",
      type: "work",
    },
    {
      title: "System Analyst & UI/UX Designer — Sistem Pemetaan Sekolah GIS",
      company: "Proyek Akademik • Politeknik Negeri Padang",
      description:
        "Menyusun analisis kebutuhan, system flow, dan prototipe antarmuka visualisasi data spasial lokasi sekolah.",
      date: "2025",
      type: "work",
    },
    {
      title: "Komisi Disiplin (Komdis)",
      company: "FORMA-PNPTD",
      description:
        "Menegakkan tata tertib organisasi, memantau kehadiran dan kedisiplinan anggota, serta menindaklanjuti pelanggaran pada setiap kegiatan.",
      date: "2025 - Sekarang",
      type: "organization",
    },
    {
      title: "Divisi Koordinator Lomba",
      company: "Panitia Tri Arena",
      description:
        "Mengoordinasikan pelaksanaan perlombaan, mulai dari pendaftaran peserta, penyusunan jadwal, hingga kelancaran pertandingan bersama panitia dan juri (Sertifikat tersedia).",
      date: "November 2025",
      type: "organization",
    },
  ],

  education: {
    campus: "Politeknik Negeri Padang",
    major: "D3 Sistem Informasi — Jurusan Teknologi Informasi",
    period: "2024 – Sekarang (Semester 5)",
    nim: "2401162006",
    courses: [
      {
        name: "Pemrograman Web",
        category: "course",
        description:
          "Pengembangan antarmuka web modern dan logika aplikasi server-side menggunakan HTML, CSS, JavaScript, dan PHP/Laravel.",
        institution: "Politeknik Negeri Padang",
      },
      {
        name: "Basis Data",
        category: "course",
        description:
          "Perancangan struktur basis data relasional, normalisasi, dan pengelolaan query pada MySQL & PostgreSQL.",
        institution: "Politeknik Negeri Padang",
      },
      {
        name: "Sistem Enterprise",
        category: "course",
        description:
          "Integrasi layanan terdistribusi melalui REST API serta arsitektur aplikasi berbasis microservices dan Docker.",
        institution: "Politeknik Negeri Padang",
      },
      {
        name: "Analisis dan Perancangan Sistem",
        category: "course",
        description:
          "Analisis kebutuhan pengguna, pemetaan alur kerja aplikasi (system flow), dan perancangan prototipe antarmuka.",
        institution: "Politeknik Negeri Padang",
      },
      {
        name: "Pemrograman Mobile Lanjut",
        category: "course",
        description:
          "Pengembangan modul autentikasi pengguna (Login dan Register) serta penyajian konten informasi mobile yang responsif.",
        institution: "Politeknik Negeri Padang",
      },
      {
        name: "Manajemen Proyek Perangkat Lunak",
        category: "course",
        description:
          "Perencanaan proyek, kolaborasi tim pengembang, dan pengendalian siklus pengembangan perangkat lunak.",
        institution: "Politeknik Negeri Padang",
      },
    ] as TikaCourse[],
  },

  projects: [
    {
      title: "Sistem E-Commerce Berbasis Microservices (mi-psdku)",
      description:
        "Mengimplementasikan arsitektur aplikasi terdistribusi dengan mengintegrasikan React (frontend), Product Service, Laravel (Cart Service), Order Service dan Python (Review Service) melalui REST API, database PostgreSQL, serta otomatisasi Docker & Docker Compose.",
      tech: ["React", "Laravel", "Python", "PostgreSQL", "Docker", "REST API"],
      github: "https://github.com/tikawln341/mi-psdku",
      category: "Full-Stack & Microservices",
    },
    {
      title: "Sistem Informasi Event Kampus (event-kampus)",
      description:
        "Membangun solusi aplikasi web terpadu untuk publikasi acara, manajemen jadwal, dan alur pendaftaran peserta kampus dengan validasi kuota serta basis data terstruktur.",
      tech: ["HTML", "CSS", "JavaScript", "PHP (Laravel)", "MySQL"],
      github: "https://github.com/tikawln341",
      category: "Full-Stack Web",
    },
    {
      title: "Sistem Pengaduan Kampus (SIMADA)",
      description:
        "Merancang arsitektur sistem dan mengembangkan aplikasi web aspirasi civitas akademika dengan fitur pengajuan laporan, pelacakan progres tindak lanjut secara real-time, dan dasbor administrator.",
      tech: ["System Analysis", "PHP (Laravel)", "MySQL", "Dashboard"],
      category: "System Analysis & Web",
    },
    {
      title: "Sistem Pemetaan Sekolah Berbasis GIS (Web GIS)",
      description:
        "Menyusun analisis kebutuhan sistem, memetakan alur kerja aplikasi (system flow), dan merancang prototipe antarmuka visualisasi data spasial sekolah yang ramah pengguna.",
      tech: ["System Flow", "Requirement Analysis", "UI/UX Design", "Web GIS"],
      category: "System Analysis & UI/UX",
    },
    {
      title: "Fitur Autentikasi & Antarmuka Aplikasi Mobile",
      description:
        "Membangun fondasi modul aplikasi mobile meliputi sistem autentikasi pengguna (Login dan Register) serta penyajian konten informasi yang responsif pada mata kuliah Mobile Lanjut.",
      tech: ["Mobile Development", "Login/Register", "Responsive UI"],
      category: "Mobile Praktikum",
    },
  ] as TikaProject[],

  socials: [
    { name: "Github", url: "https://github.com/tikawln341", icon: "github" },
    { name: "Gmail", url: "mailto:tikawulandari@gmail.com", icon: "gmail" },
    { name: "WhatsApp", url: "https://wa.me/6283825982492", icon: "whatsapp" },
    { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  ],
};