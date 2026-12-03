'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import TransitionLink from '@/components/common/transitionLink'
import { tikaData } from '@/utils/data/tikaData'
import {
  FaCoffee,
  FaCode,
  FaUsers,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPhp,
  FaLaravel,
  FaPython,
  FaNodeJs,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaMobileAlt,
  FaPlug,
} from 'react-icons/fa'
import { SiMysql, SiPostgresql } from 'react-icons/si'
import { FiArrowUpRight } from 'react-icons/fi'

const techList = [
  { name: 'HTML5', icon: <FaHtml5 /> },
  { name: 'CSS3', icon: <FaCss3Alt /> },
  { name: 'JavaScript', icon: <FaJs /> },
  { name: 'React', icon: <FaReact /> },
  { name: 'PHP', icon: <FaPhp /> },
  { name: 'Laravel', icon: <FaLaravel /> },
  { name: 'Python', icon: <FaPython /> },
  { name: 'Node.js', icon: <FaNodeJs /> },
  { name: 'MySQL', icon: <SiMysql /> },
  { name: 'PostgreSQL', icon: <SiPostgresql /> },
  { name: 'REST API', icon: <FaPlug /> },
  { name: 'Docker', icon: <FaDocker /> },
  { name: 'Git', icon: <FaGitAlt /> },
  { name: 'GitHub', icon: <FaGithub /> },
  { name: 'Mobile Dev', icon: <FaMobileAlt /> },
]

export default function AboutPage() {
  const [showNextBtn, setShowNextBtn] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowNextBtn(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const fadeInAnimationVariants = {
    hidden: { opacity: 0, y: 100 },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.05 * index + 0.25 },
    }),
  }

  return (
    <section className="py-4 pb-24">
      {/* Tombol Next Page di Sudut Kanan Atas saat Mulai Scroll */}
      <AnimatePresence>
        {showNextBtn && (
          <motion.div
            initial={{ opacity: 0, scale: 0.6, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed right-5 top-5 z-50 md:right-8 md:top-6"
          >
            <TransitionLink
              href="/education"
              label="Next: Education"
              title="Lanjut ke halaman Education"
              className="group flex h-12 w-12 items-center justify-center rounded-full border-4 border-black-primary bg-yellow-primary text-black-primary shadow-button shadow-black-primary transition-transform hover:scale-110 md:h-14 md:w-14"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black-primary transition-transform duration-200 group-hover:rotate-45">
                <FiArrowUpRight className="text-lg font-bold md:text-xl" />
              </span>
            </TransitionLink>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Heading */}
      <div className="mb-12 text-center">
        <h1 className="inline-block text-3xl font-extrabold md:text-4xl">
          😎{' '}
          <span className="border-b-4 border-yellow-primary pb-1">
            it&apos;s More About Me.
          </span>
        </h1>
      </div>

      {/* Foto & Deskripsi Skala Besar Seperti Referensi */}
      <div className="mx-auto mb-24 flex max-w-6xl flex-col items-center justify-center gap-10 lg:flex-row lg:gap-14">
        <div className="relative h-72 w-72 shrink-0 rounded-3xl border-4 border-black-primary bg-yellow-primary shadow-image-card shadow-black-primary md:h-96 md:w-96">
          {/* Wadah gambar full sampai tepi garis hitam */}
          <div className="relative h-full w-full overflow-hidden rounded-[20px]">
            <Image
              src="/me.png"
              alt="Tika Wulandari"
              width={400}
              height={400}
              unoptimized
              className="h-full w-full translate-x-3 translate-y-3 scale-125 object-cover object-[right_80%]"
            />
          </div>

          {/* Ikon Kopi Oranye Besar di Kanan Atas Kartu */}
          <div className="absolute -right-7 top-6 z-10 flex h-14 w-16 items-center justify-center rounded-t-xl rounded-br-xl border-4 border-black-primary bg-orange-primary text-black-primary shadow-image-card shadow-black-primary md:h-16 md:w-20">
            <FaCoffee className="text-2xl md:text-3xl" />
          </div>
        </div>

        <div className="space-y-5 text-justify text-base leading-relaxed opacity-90 lg:w-1/2 xl:text-lg">
          {tikaData.profile.aboutParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      {/* My Experience */}
      <div className="mb-12 text-center">
        <h2 className="inline-block text-3xl font-extrabold md:text-4xl">
          💼{' '}
          <span className="border-b-4 border-yellow-primary pb-1">
            My Experience
          </span>
        </h2>
      </div>

      <div className="relative mx-auto mb-24 max-w-6xl py-4">
        <div className="absolute bottom-0 left-1/2 top-0 hidden w-1 -translate-x-1/2 bg-black-primary dark:bg-yellow-primary md:block" />

        <div className="space-y-10">
          {tikaData.experiences.map((exp, idx) => {
            const isRight = idx % 2 === 0
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`relative flex flex-col items-center md:flex-row ${
                  isRight ? 'md:justify-end' : 'md:justify-start'
                }`}
              >
                <div className="absolute left-1/2 z-10 hidden h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-4 border-black-primary bg-yellow-primary text-black-primary shadow-button shadow-black-primary md:flex">
                  {exp.type === 'work' ? (
                    <FaCode className="text-xl" />
                  ) : (
                    <FaUsers className="text-xl" />
                  )}
                </div>

                <div className="w-full rounded-2xl border-4 border-black-primary bg-white p-6 text-black-primary shadow-button shadow-black-primary transition-transform duration-150 hover:scale-[1.02] md:w-[44%]">
                  <h3 className="text-lg font-extrabold md:text-xl">
                    {exp.title}
                  </h3>
                  <p className="mb-2 text-sm font-bold text-slate-700 md:text-base">
                    {exp.company}
                  </p>
                  <p className="mb-3 text-sm leading-relaxed text-slate-600">
                    {exp.description}
                  </p>
                  <span className="text-xs font-bold text-black-primary md:text-sm">
                    {exp.date}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="mb-12 text-center">
        <h2 className="inline-block text-3xl font-extrabold md:text-4xl">
          🎯{' '}
          <span className="border-b-4 border-yellow-primary pb-1">
            Tech Stack That I Use.
          </span>
        </h2>
      </div>

      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-5 xl:gap-8">
        {techList.map((item, idx) => (
          <motion.div
            key={idx}
            initial="hidden"
            whileInView="animate"
            variants={fadeInAnimationVariants}
            viewport={{ once: true }}
            custom={idx}
            className="flex h-28 w-28 flex-col items-center justify-center gap-y-2 rounded-2xl border-2 border-black-primary bg-white text-black-primary shadow-button shadow-black-primary duration-150 hover:scale-105 hover:shadow-button-card md:h-36 md:w-36 md:p-4"
          >
            <div className="text-4xl text-black-primary md:text-6xl">
              {item.icon}
            </div>
            <span className="text-sm font-bold md:text-lg">{item.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}