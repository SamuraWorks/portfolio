"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { HERO, MARQUEE_ITEMS } from "@/lib/constants"
import { TopographicBg } from "./topographic-bg"
import { Typewriter } from "./typewriter"

export function Hero() {
  const reduce = useReducedMotion()
  const words = HERO.headline.split(" ")

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pb-28 pt-28 lg:pt-32"
    >
      <TopographicBg />
      <div className="pointer-events-none absolute inset-0 dot-grid" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-5 lg:px-8">
        {/* Text — 60% */}
        <div className="lg:col-span-3">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hairline bg-card/50 px-4 py-1.5 font-mono text-xs text-muted-foreground"
          >
            <span className="h-2 w-2 rounded-full bg-status" />
            Freetown, Sierra Leone · Open to Opportunities
          </motion.p>
          
          <h1 className="font-display text-4xl font-bold leading-[1.05] text-balance text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            {words.map((word, i) => (
              <motion.span
                key={`${word}-${i}`}
                initial={reduce ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: "easeOut" }}
                className="mr-[0.28em] inline-block"
              >
                {word === "Africa's" || word === "Future" ? (
                  <span className="text-amber">{word}</span>
                ) : (
                  word
                )}
              </motion.span>
            ))}
          </h1>

          <div className="mt-5 flex items-center gap-3 font-mono text-lg text-foreground/90 sm:text-xl">
            <span className="h-4 w-px bg-amber" />
            <Typewriter words={HERO.roles} />
          </div>

          <motion.p
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 max-w-xl font-serif text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {HERO.body}
          </motion.p>

          <motion.ul
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.5 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {HERO.openTo.map((item) => (
              <li
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-card/40 px-3 py-1.5 text-xs text-foreground/80"
              >
                <span aria-hidden="true">{item.emoji}</span>
                {item.label}
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border border-amber px-6 py-3 text-sm font-semibold text-amber transition-colors hover:bg-amber hover:text-primary-foreground"
            >
              <BookOpen className="h-4 w-4" />
              Read My Story
            </Link>
          </motion.div>
        </div>

        {/* Photo — 40% */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xs lg:col-span-2 lg:max-w-sm"
        >
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-[2rem] opacity-50 blur-2xl"
              style={{ background: "radial-gradient(circle, rgba(var(--glow-rgb),0.4), transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] ring-2 ring-amber/70">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG-20261118-WA0011-2Ux8TMR9HzNWk8SkehxTCNJ7n4qL04.jpg"
                alt="Portrait of Samuel Samura, engineering student and climate-tech innovator"
                width={520}
                height={640}
                priority
                className="h-auto w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-2 rounded-2xl border border-amber/40 bg-card/90 px-4 py-2.5 backdrop-blur-md sm:-right-4">
              <p className="text-sm font-semibold text-foreground">
                {HERO.badge}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee strip */}
      <div className="absolute inset-x-0 bottom-0 border-y border-hairline bg-card/40 py-3">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={i}
                className="mx-6 inline-flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-amber/80"
              >
                {item}
                <span className="text-amber/40" aria-hidden="true">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
