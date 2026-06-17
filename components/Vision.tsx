import { VISION } from "@/lib/constants"
import { Reveal } from "./reveal"

export function Vision() {
  return (
    <section className="relative overflow-hidden px-5 py-28 lg:px-8 lg:py-36">
      <div className="pointer-events-none absolute inset-0 dot-grid" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-6 select-none font-display text-[10rem] leading-none text-amber/15 sm:left-10 sm:text-[16rem]"
      >
        &ldquo;
      </span>

      <div className="relative mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="rule-amber mx-auto mb-6" />
          <h2 className="font-display text-3xl font-bold leading-tight text-balance text-white sm:text-4xl md:text-5xl">
            {VISION.title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {VISION.body}
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <ul className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-10">
            {VISION.pillars.map((pillar) => (
              <li key={pillar.label} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 place-items-center rounded-full bg-amber-soft text-xl"
                >
                  {pillar.emoji}
                </span>
                <span className="font-mono text-sm uppercase tracking-wider text-foreground/85">
                  {pillar.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
