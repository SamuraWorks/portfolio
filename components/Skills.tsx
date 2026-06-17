"use client"

import { motion, useReducedMotion } from "framer-motion"
import { SKILL_GROUPS } from "@/lib/constants"
import { SectionHeading } from "./section-heading"

export function Skills() {
  const reduce = useReducedMotion()

  return (
    <section id="skills" className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28">
      <div className="pointer-events-none absolute inset-0 dot-grid" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="Capabilities" title="Technical Arsenal" />

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {SKILL_GROUPS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-amber">
                {group.title}
              </h3>
              <motion.ul
                className="flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.05 } },
                }}
              >
                {group.skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={
                      reduce
                        ? undefined
                        : {
                            hidden: { opacity: 0, scale: 0.6 },
                            show: {
                              opacity: 1,
                              scale: 1,
                              transition: { type: "spring", stiffness: 320, damping: 18 },
                            },
                          }
                    }
                    className="cursor-default rounded-full border border-hairline bg-card px-3.5 py-1.5 text-sm text-foreground/85 transition-colors hover:border-amber hover:text-amber"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
