"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"

export function Typewriter({
  words,
  className,
}: {
  words: string[]
  className?: string
}) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState("")
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const current = words[index % words.length]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1600)
    } else if (deleting && text === "") {
      setDeleting(false)
      setIndex((i) => (i + 1) % words.length)
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1),
          )
        },
        deleting ? 45 : 85,
      )
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, reduce])

  if (reduce) {
    return (
      <span className={className} aria-live="polite">
        {words[0]}
      </span>
    )
  }

  return (
    <span className={className} aria-live="polite">
      <span className="text-amber">{text}</span>
      <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] animate-pulse bg-amber align-middle" />
    </span>
  )
}
