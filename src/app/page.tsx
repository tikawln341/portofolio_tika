'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import ScrambleText from '@/components/common/ScrambleText'
import TransitionLink from '@/components/common/transitionLink'
import { tikaData } from '@/utils/data/tikaData'
import { FaFileAlt, FaRocket } from 'react-icons/fa'

export default function HomePage() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [typed, setTyped] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [isHatched, setIsHatched] = useState(false)

  useEffect(() => {
    const current = tikaData.profile.roles[roleIdx]
    const delay = deleting ? 45 : 90

    const timeout = setTimeout(() => {
      if (!deleting && typed.length < current.length) {
        setTyped(current.slice(0, typed.length + 1))
      } else if (!deleting && typed.length === current.length) {
        setTimeout(() => setDeleting(true), 1300)
      } else if (deleting && typed.length > 0) {
        setTyped(current.slice(0, typed.length - 1))
      } else {
        setDeleting(false)
        setRoleIdx((prev) => (prev + 1) % tikaData.profile.roles.length)
      }
    }, delay)

    return () => clearTimeout(timeout)
  }, [typed, deleting, roleIdx])

  return (
    <section className="flex min-h-[78vh] w-full items-center justify-center px-4">
      <div className="mx-auto flex w-full max-w-[920px] flex-col items-center justify-center gap-8 md:flex-row md:gap-6">
        {/* Bagian Kiri */}
        <div className="w-full text-center md:w-[64%] md:text-left">
          <h1 className="mb-3 text-5xl font-bold tracking-tight text-black-primary dark:text-white sm:text-6xl lg:text-[62px] lg:leading-[1.1]">
            <ScrambleText text={tikaData.profile.name} />
          </h1>

          <div className="mb-2 flex items-center justify-center gap-3 text-2xl font-bold text-black-primary dark:text-white sm:text-3xl lg:text-[32px] md:justify-start">
            <span>{tikaData.profile.greeting}</span>
            <Image
              src="/wave.gif"
              alt="Wave"
              width={40}
              height={40}
              unoptimized
            />
          </div>

          <h2 className="mb-4 text-2xl font-bold text-black-primary dark:text-white sm:text-3xl lg:text-[32px]">
            I&apos;m{' '}
            <span className="font-bold text-yellow-primary">
              {typed}
              <span className="animate-pulse">|</span>
            </span>
          </h2>

          <p className="mx-auto mb-7 max-w-xl text-sm font-normal leading-relaxed text-slate-500 dark:text-zinc-300 sm:text-[15px] md:mx-0">
            Saya mahasiswa{' '}
            <span className="font-semibold text-slate-700 dark:text-white">
              D3 Sistem Informasi
            </span>{' '}
            dari Indonesia, berpengalaman dalam pengembangan{' '}
            <span className="font-semibold text-slate-700 dark:text-white">
              Full-Stack Web, Microservices, dan Mobile
            </span>
            , serta siap magang mulai Februari 2027.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <TransitionLink
              href="/resume"
              label="My Resume"
              className="inline-flex items-center gap-3 rounded-2xl border-4 border-black-primary bg-yellow-primary px-6 py-3.5 text-base font-bold text-black-primary shadow-button shadow-black-primary transition-transform hover:-translate-y-0.5 sm:text-lg"
            >
              <FaFileAlt className="text-lg" />
              <span>My Resume</span>
            </TransitionLink>

            <TransitionLink
              href="/about"
              label="See More About Me"
              className="inline-flex items-center gap-3 rounded-2xl border-4 border-black-primary bg-white px-6 py-3.5 text-base font-bold text-black-primary shadow-button shadow-black-primary transition-transform hover:-translate-y-0.5 sm:text-lg"
            >
              <FaRocket className="text-lg" />
              <span>See More About Me</span>
            </TransitionLink>
          </div>
        </div>

        {/* Bagian Kanan: Telur Interaktif */}
        <div className="flex w-full items-center justify-center md:w-[36%]">
          <button
            onClick={() => setIsHatched(!isHatched)}
            className="transition-transform duration-200 hover:scale-105 focus:outline-none"
            title="Klik telurnya!"
          >
            <Image
              src={isHatched ? '/hatch.png' : '/egg.png'}
              alt="Interactive Egg"
              width={295}
              height={350}
              priority
              unoptimized
              className="h-auto w-60 sm:w-68 md:w-72 lg:w-[295px]"
            />
          </button>
        </div>
      </div>
    </section>
  )
}