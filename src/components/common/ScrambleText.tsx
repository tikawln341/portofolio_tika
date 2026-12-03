'use client'

import React, { useState, useEffect, useCallback } from 'react'

const CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*'

export default function ScrambleText({ text }: { text: string }) {
  const [output, setOutput] = useState(text)

  const scramble = useCallback(() => {
    let iteration = 0
    const interval = setInterval(() => {
      setOutput(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' '
            if (index < iteration) return text[index]
            return CHARS[Math.floor(Math.random() * CHARS.length)]
          })
          .join('')
      )
      if (iteration >= text.length) clearInterval(interval)
      iteration += 1 / 3
    }, 35)
  }, [text])

  useEffect(() => {
    scramble()
  }, [scramble])

  return (
    <span onMouseEnter={scramble} className="cursor-pointer select-none">
      {output}
    </span>
  )
}