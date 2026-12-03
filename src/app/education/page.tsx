'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import NextPageButton from '@/components/common/NextPageButton'
import { tikaData } from '@/utils/data/tikaData'
import { FaEye, FaLink } from 'react-icons/fa'

interface EducationItem {
  title: string
  issuer: string
  category: string
  description: string
  credentialUrl?: string
}

const educationItems: EducationItem[] = [
  {
    title: 'HCIA-Security V4.0 Course',
    issuer: 'Huawei ICT Academy • Issue Date: 2026-11-13',
    category: 'competence',
    description:
      'Menyelesaikan pembelajaran dan ujian kelulusan kursus HCIA-Security V4.0 dari Huawei ICT Academy yang mencakup dasar keamanan jaringan, firewall, enkripsi, serta perlindungan infrastruktur sistem informasi (Certificate Code: EBG20261113003115).',
    credentialUrl: '/cert-hcia-security.png',
  },
  {
    title: 'Overview of AI',
    issuer: 'Huawei ICT Academy • Issue Date: 2026-11-13',
    category: 'competence',
    description:
      'Menyelesaikan pembelajaran dan ujian kelulusan kursus Overview of AI dari Huawei ICT Academy mengenai konsep kecerdasan buatan (Artificial Intelligence), machine learning, deep learning, serta penerapannya (Certificate Code: ICT20261113113573).',
    credentialUrl: '/cert-overview-ai.png',
  },
  {
    title: 'Panitia PKKMB Mahasiswa Baru 2025',
    issuer: 'Politeknik Negeri Padang • FORMA-PNPTD (Agustus 2025)',
    category: 'committee',
    description:
      'Berpartisipasi aktif sebagai panitia pelaksana kegiatan Pengenalan Kehidupan Kampus Mahasiswa Baru (PKKMB) di Politeknik Negeri Padang Kampus Tanah Datar (No. Sertifikat: 001/PKKMB/PNP-TD/VIII/2025).',
    credentialUrl: '/cert-pkkmb-2025.jpg',
  },
  {
    title: 'Panitia Festival Karya Inovatif — Turnamen VolleyBall',
    issuer: 'Politeknik Negeri Padang PSDKU Tanah Datar (2024)',
    category: 'committee',
    description:
      'Berperan sebagai panitia penyelenggara kegiatan Festival Karya Inovatif Politeknik Negeri Padang PSDKU Tanah Datar pada Turnamen VolleyBall Antar Kampus/Perguruan Tinggi (No. Sertifikat: 747/PL9/PP/2024).',
    credentialUrl: '/cert-volley-2024.jpg',
  },
  {
    title: 'Pemrograman Web & Arsitektur Microservices',
    issuer: 'Politeknik Negeri Padang • D3 Sistem Informasi',
    category: 'course',
    description:
      'Pengembangan aplikasi web modern menggunakan HTML, CSS, JavaScript, React, Next.js, PHP (Laravel), Node.js/Express, Python/Flask, integrasi REST API, serta orkestrasi Docker Compose.',
  },
  {
    title: 'Basis Data & Sistem Enterprise',
    issuer: 'Politeknik Negeri Padang • D3 Sistem Informasi',
    category: 'course',
    description:
      'Perancangan skema relasional dan non-relasional menggunakan MySQL, PostgreSQL, dan MongoDB, validasi integritas data, serta pengelolaan transaksi antarlayanan.',
  },
  {
    title: 'Analisis & Perancangan Sistem Informasi',
    issuer: 'Politeknik Negeri Padang • D3 Sistem Informasi',
    category: 'course',
    description:
      'Pemodelan alur proses bisnis, analisis kebutuhan pengguna, penyusunan UML/ERD, serta perancangan antarmuka sistem informasi dan Web GIS.',
  },
  {
    title: 'Pemrograman Mobile & Manajemen Proyek',
    issuer: 'Politeknik Negeri Padang • D3 Sistem Informasi (PBL Project)',
    category: 'course',
    description:
      'Menerapkan konsep pemrograman mobile berbasis Flutter/Dart serta manajemen siklus proyek perangkat lunak dalam proyek Project-Based Learning (PBL) yang sedang berjalan: pengembangan Sistem Pemesanan UMKM Lapak Jajanan (mencakup fitur katalog menu, keranjang & checkout pelanggan, simulasi pembayaran QRIS, pelacakan status pesanan, serta riwayat transaksi).',
    credentialUrl: 'https://github.com/muhammadsyaiful2601/lapak-jajanan',
  },
]

export default function EducationPage() {
  const [selectedItem, setSelectedItem] = useState<EducationItem | null>(null)

  return (
    <section className="py-4 pb-24">
      {/* Tombol Next Page ke Project saat Scroll */}
      <NextPageButton href="/project" label="Next: Project" />

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="inline-block text-3xl font-extrabold md:text-4xl">
          🎓{' '}
          <span className="border-b-4 border-yellow-primary pb-1">
            My Education
          </span>
        </h1>
      </div>

      {/* Kartu Utama Institusi */}
      <div className="mx-auto mb-10 max-w-4xl rounded-2xl border-4 border-black-primary bg-white p-6 text-black-primary shadow-button shadow-black-primary md:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="mb-2 inline-block rounded-lg border-2 border-black-primary bg-yellow-primary px-3 py-1 text-xs font-extrabold">
              2024 – Sekarang (Semester 5)
            </span>
            <h2 className="text-xl font-extrabold md:text-2xl">
              {tikaData.education.institution}
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-600 md:text-base">
              {tikaData.education.program} • NIM: {tikaData.education.nim} • IPK
              3,64/4,00
            </p>
          </div>

          <div className="rounded-xl border-2 border-black-primary bg-slate-50 px-4 py-3 text-left md:text-right">
            <p className="text-xs font-semibold text-slate-500">
              Kesiapan Magang
            </p>
            <p className="text-sm font-extrabold text-black-primary md:text-base">
              Februari 2027 (4 Bulan)
            </p>
          </div>
        </div>
      </div>

      {/* Grid 2 Kolom Kartu Mata Kuliah & Sertifikasi */}
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        {educationItems.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.08 }}
            className="flex min-h-[190px] flex-col justify-between rounded-2xl border-4 border-black-primary bg-white p-6 text-black-primary shadow-button shadow-black-primary transition-transform duration-150 hover:-translate-y-1"
          >
            <div>
              <h3 className="text-lg font-extrabold leading-snug md:text-xl">
                {item.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-600">
                {item.issuer}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <span className="rounded-lg border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {item.category}
              </span>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setSelectedItem(item)}
                  title="Lihat Detail"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black-primary bg-yellow-primary text-black-primary transition-transform hover:scale-110"
                >
                  <FaEye className="text-sm" />
                </button>

                {item.credentialUrl && (
                  <a
                    href={item.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Lihat Tautan / Sertifikat"
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-black-primary bg-yellow-primary text-black-primary transition-transform hover:scale-110"
                  >
                    <FaLink className="text-sm" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Detail Saat Ikon Mata Diklik */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border-4 border-black-primary bg-white p-6 text-black-primary shadow-button shadow-black-primary"
          >
            <span className="mb-2 inline-block rounded-md bg-yellow-primary px-2.5 py-0.5 text-xs font-bold">
              {selectedItem.category}
            </span>
            <h3 className="text-xl font-extrabold">{selectedItem.title}</h3>
            <p className="mb-4 text-xs font-semibold text-slate-500">
              {selectedItem.issuer}
            </p>
            <p className="mb-6 text-sm leading-relaxed text-slate-700">
              {selectedItem.description}
            </p>
            <button
              onClick={() => setSelectedItem(null)}
              className="w-full rounded-xl border-2 border-black-primary bg-yellow-primary py-2.5 text-sm font-extrabold text-black-primary shadow-button shadow-black-primary"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </section>
  )
}