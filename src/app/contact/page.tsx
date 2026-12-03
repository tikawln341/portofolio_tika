'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  FaGithub,
  FaEnvelope,
  FaWhatsapp,
  FaTiktok,
  FaInstagram,
  FaTelegramPlane,
} from 'react-icons/fa'

const contacts = [
  {
    name: 'Github',
    href: 'https://github.com/tikawln341',
    icon: <FaGithub className="text-3xl" />,
  },
  {
    name: 'Gmail',
    href: 'mailto:tikawln341@gmail.com',
    icon: <FaEnvelope className="text-3xl" />,
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/6283825982492',
    icon: <FaWhatsapp className="text-3xl" />,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@_tikawlndri?_r=1&_t=ZS-9BueQTMBdlX',
    icon: <FaTiktok className="text-3xl" />,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/_tikawlndri',
    icon: <FaInstagram className="text-3xl" />,
  },
  {
    name: 'Telegram',
    href: 'https://t.me/+6283180208284',
    icon: <FaTelegramPlane className="text-3xl" />,
  },
]

export default function ContactPage() {
  return (
    <section className="flex min-h-[75vh] flex-col items-center justify-center px-4 py-6">
      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="inline-block text-3xl font-extrabold md:text-4xl">
          📇{' '}
          <span className="border-b-8 border-yellow-primary pb-1">
            Find Me On.
          </span>
        </h1>
      </div>

      {/* Grid 3 Kolom Kartu Kontak Besar */}
      <div className="mx-auto grid w-full max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {contacts.map((item, idx) => (
          <motion.a
            key={idx}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
            className="flex items-center justify-start gap-5 rounded-2xl border-4 border-black-primary bg-white px-7 py-5 text-black-primary shadow-button shadow-black-primary transition-transform duration-150 hover:-translate-y-1 hover:bg-yellow-primary"
          >
            <span className="shrink-0 text-black-primary">{item.icon}</span>
            <span className="text-base font-bold md:text-lg">{item.name}</span>
          </motion.a>
        ))}
      </div>
    </section>
  )
}