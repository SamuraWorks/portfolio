"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion"
import { TIMELINE_STOPS } from "@/lib/constants"

export function Timeline() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 60%"],
  })
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 24,
  })

  return (
    <ol ref={ref} className="relative ml-2">
      {/* track */}
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-hairline"
      />
      {/* progress fill */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          style={{ scaleY: lineScale, transformOrigin: "top" }}
          className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-amber"
        />
      )}

      {TIMELINE_STOPS.map((stop, i) => (
        <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
          <motion.span
            initial={reduce ? false : { scale: 0.4, opacity: 0.4 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, margin: "-40% 0px -40% 0px" }}
            transition={{ type: "spring", stiffness: 200, damping: 16 }}
            className="relative z-10 mt-1 grid h-4 w-4 shrink-0 place-items-center"
          >
            <span className="absolute h-4 w-4 rounded-full bg-amber/25 blur-[3px]" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber ring-2 ring-background" />
          </motion.span>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
            transition={{ duration: 0.4 }}
            className="-mt-0.5"
          >
            <p className="font-medium leading-snug text-foreground">{stop.title}</p>
            {stop.detail && (
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {stop.detail}
              </p>
            )}
          </motion.div>
        </li>
      ))}
    </ol>
  )
}
