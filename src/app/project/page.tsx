'use client'

import React from 'react'
import { motion } from 'framer-motion'
import NextPageButton from '@/components/common/NextPageButton'
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa'

interface ProjectItem {
  title: string
  category: string
  description: string
  techStack: string[]
  repoUrl?: string
  figmaUrl?: string
  demoUrl?: string
  statusNote?: string
}

const projectsList: ProjectItem[] = [
  {
    title: 'Sistem E-Commerce Berbasis Microservices (mi-psdku)',
    category: 'Full-Stack & Microservices',
    description:
      'Membangun aplikasi e-commerce dengan 4 layanan backend independen (Product: Node.js/Express, Cart: Laravel, Review: Python/Flask, Order: Laravel) dan antarmuka React dengan database terpisah (MySQL, PostgreSQL, MongoDB), integrasi REST API, Docker Compose, serta snapshot harga pesanan.',
    techStack: ['React', 'Node.js', 'Laravel', 'Python', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/tikawln341/mi-psdku',
  },
  {
    title: 'Sistem Pemesanan UMKM Lapak Jajanan (PBL Project)',
    category: 'Mobile App Development',
    description:
      'Proyek Project-Based Learning (PBL) berbasis Flutter/Dart untuk digitalisasi pemesanan UMKM Lapak Jajanan, mencakup antarmuka pelanggan (katalog menu, keranjang, checkout, simulasi pembayaran QRIS, pelacakan status pesanan, dan riwayat transaksi) serta dukungan manajemen multi-peran.',
    techStack: ['Flutter', 'Dart', 'GoRouter', 'REST API', 'Mobile UI'],
    repoUrl: 'https://github.com/muhammadsyaiful2601/lapak-jajanan',
  },
  {
    title: 'Sistem Informasi Event Kampus (event_kampus)',
    category: 'Full-Stack Web',
    description:
      'Membangun portal web berbasis Laravel untuk publikasi acara, manajemen jadwal, dan pendaftaran peserta kegiatan kampus dengan validasi database guna memastikan akurasi kuota peserta.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'PHP (Laravel)', 'MySQL'],
    repoUrl: 'https://github.com/tikawln341/event_kampus',
  },
  {
    title: 'Aplikasi Pencarian Film OMDb (omdb_tikaa)',
    category: 'Laravel & REST API',
    description:
      'Proyek eksplorasi dan pembelajaran framework PHP Laravel dengan mengintegrasikan OMDb Public REST API untuk fitur pencarian judul film, penampilan poster, serta rincian informasi sinopsis dan tahun rilis.',
    techStack: ['PHP (Laravel)', 'Blade', 'OMDb REST API', 'Bootstrap'],
    repoUrl: 'https://github.com/tikawln341/omdb_tikaa',
  },
  {
    title: 'Sistem Pengaduan Kampus (SIMADA)',
    category: 'System Analysis & Web App',
    description:
      'Menganalisis alur pelaporan dan membangun sistem aspirasi civitas akademika dengan fitur pengajuan laporan, pelacakan status tindak lanjut secara real-time, serta dasbor pengelola.',
    techStack: ['PHP (Laravel)', 'MySQL', 'Bootstrap', 'System Analysis'],
    statusNote: 'Academic Web & System Analysis Project',
  },
  {
    title: 'Sistem Pemetaan Sekolah Berbasis GIS',
    category: 'Web GIS & UI/UX Design',
    description:
      'Menyusun analisis kebutuhan sistem, pemodelan system flow, serta merancang prototipe antarmuka visualisasi data spasial lokasi sekolah secara interaktif.',
    techStack: ['Web GIS', 'UI/UX Prototyping', 'Figma', 'System Flow'],
    statusNote: 'UI/UX Prototype & System Flow',
  },
  {
    title: 'Personal Portfolio Website (portofolio_tika)',
    category: 'Frontend Web',
    description:
      'Merancang dan membangun situs portofolio interaktif menggunakan Next.js App Router, animasi scroll Framer Motion, transisi halaman dinamis, serta tata letak responsif bergaya neo-brutalism.',
    techStack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
    repoUrl: 'https://github.com/tikawln341/portofolio_tika',
  },
]

export default function ProjectPage() {
  return (
    <section className="py-4 pb-24">
      {/* Tombol Next Page ke Resume saat Scroll */}
      <NextPageButton href="/resume" label="Next: Resume" />

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="inline-block text-3xl font-extrabold md:text-4xl">
          ⚒️{' '}
          <span className="border-b-4 border-yellow-primary pb-1">
            My Projects.
          </span>
        </h1>
      </div>

      {/* Grid Kartu Proyek 2 Kolom Berbingkai Tebal */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-7 md:grid-cols-2">
        {projectsList.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="flex flex-col justify-between rounded-2xl border-4 border-black-primary bg-white p-6 text-black-primary shadow-button shadow-black-primary transition-transform duration-150 hover:-translate-y-1 md:p-7"
          >
            <div>
              {/* Lencana Kategori & Ikon */}
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="inline-block rounded-lg border-2 border-black-primary bg-yellow-primary px-3 py-1 text-xs font-extrabold text-black-primary">
                  {project.category}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-black-primary bg-slate-50 text-black-primary">
                  <FaCode className="text-sm" />
                </span>
              </div>

              {/* Judul & Deskripsi Proyek */}
              <h2 className="mb-2.5 text-xl font-extrabold leading-snug">
                {project.title}
              </h2>
              <p className="mb-5 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>
            </div>

            <div>
              {/* Tag Tech Stack */}
              <div className="mb-6 flex flex-wrap gap-2">
                {project.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Tombol Aksi */}
              <div className="flex flex-wrap items-center gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-black-primary bg-yellow-primary px-4 py-2 text-xs font-extrabold text-black-primary shadow-button shadow-black-primary transition-transform hover:-translate-y-0.5 sm:text-sm"
                  >
                    <FaGithub className="text-base" />
                    <span>Source Code</span>
                  </a>
                )}

                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-black-primary bg-yellow-primary px-4 py-2 text-xs font-extrabold text-black-primary shadow-button shadow-black-primary transition-transform hover:-translate-y-0.5 sm:text-sm"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    <span>UI/UX Prototype</span>
                  </a>
                )}

                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border-2 border-black-primary bg-white px-4 py-2 text-xs font-extrabold text-black-primary shadow-button shadow-black-primary transition-transform hover:-translate-y-0.5 sm:text-sm"
                  >
                    <FaExternalLinkAlt className="text-xs" />
                    <span>Live Demo</span>
                  </a>
                )}

                {!project.repoUrl && !project.figmaUrl && !project.demoUrl && (
                  <span className="inline-block rounded-xl border-2 border-slate-300 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-slate-600">
                    {project.statusNote || 'Academic & System Analysis Project'}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}