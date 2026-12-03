'use client'

import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TransitionLink from '@/components/common/transitionLink'
import { FiArrowUpRight } from 'react-icons/fi'

interface NextPageButtonProps {
  href: string
  label: string
}

export default function NextPageButton({ href, label }: NextPageButtonProps) {
  const [showBtn, setShowBtn] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowBtn(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {showBtn && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: -20 }}
          transition={{ duration: 0.2 }}
          className="fixed right-5 top-5 z-50 md:right-8 md:top-6"
        >
          <TransitionLink
            href={href}
            label={label}
            className="group flex h-12 w-12 items-center justify-center rounded-full border-4 border-black-primary bg-yellow-primary text-black-primary shadow-button shadow-black-primary transition-transform hover:scale-110 md:h-14 md:w-14"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-black-primary transition-transform duration-200 group-hover:rotate-45">
              <FiArrowUpRight className="text-lg font-extrabold" />
            </span>
          </TransitionLink>
        </motion.div>
      )}
    </AnimatePresence>
  )
}