'use client'

import React, { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import TransitionLink from './common/transitionLink'
import { FaGithub, FaBars, FaTimes } from 'react-icons/fa'

const navMenus = [
  { label: '🚀 Home', href: '/' },
  { label: '😎 About', href: '/about' },
  { label: '🎓 Education', href: '/education' },
  { label: '⚒️ Project', href: '/project' },
  { label: '📄 Resume', href: '/resume' },
  { label: '📇 Contact', href: '/contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="flex w-full items-center justify-between px-5 py-4 md:px-10">
        {/* Badge GitHub Kiri Atas */}
        <a
          href="https://github.com/tikawln341"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border-2 border-black-primary bg-white px-3.5 py-2 text-black-primary shadow-button shadow-black-primary transition-transform hover:-translate-y-0.5"
        >
          <FaGithub className="text-2xl text-black-primary" />
          <div className="leading-tight">
            <p className="text-xs font-extrabold text-black-primary md:text-sm">
              tikawln341
            </p>
            <p className="text-[11px] font-bold text-black-primary">
              ⭐ D3 SI • PNP
            </p>
          </div>
        </a>

        {/* Menu Navigasi: Teks sedikit abu-abu saat tidak aktif */}
        <nav
          className={`hidden items-center gap-5 transition-all duration-300 md:flex lg:gap-6 ${
            scrolled
              ? 'fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-2xl border-2 border-black-primary bg-white px-5 py-2.5 shadow-[0_4px_0_#0f172a]'
              : ''
          }`}
        >
          {navMenus.map((item) => {
            const active = pathname === item.href
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                label={item.label}
                className={`whitespace-nowrap pb-0.5 text-sm font-semibold transition-all md:text-[15px] ${
                  active
                    ? 'border-b-4 border-yellow-primary font-bold text-black-primary dark:text-white'
                    : 'text-slate-600 hover:text-black-primary dark:text-zinc-400 dark:hover:text-white'
                }`}
              >
                {item.label}
              </TransitionLink>
            )
          })}
        </nav>

        {/* Tombol Mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border-2 border-black-primary bg-yellow-primary p-2 text-black-primary shadow-button shadow-black-primary md:hidden"
          aria-label="Menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Dropdown Mobile */}
      {menuOpen && (
        <div className="flex flex-col gap-3 border-b-2 border-black-primary bg-white px-5 py-4 dark:bg-black-primary md:hidden">
          {navMenus.map((item) => (
            <TransitionLink
              key={item.href}
              href={item.href}
              label={item.label}
              className="py-1 text-sm font-semibold text-slate-600"
            >
              {item.label}
            </TransitionLink>
          ))}
        </div>
      )}
    </header>
  )
}