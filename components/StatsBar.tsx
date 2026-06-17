import { STATS } from "@/lib/constants"
import { AnimatedCounter } from "./animated-counter"
import { RevealGroup, RevealChild } from "./reveal"

export function StatsBar() {
  return (
    <section aria-label="Impact metrics" className="relative z-10 -mt-px px-5 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <RevealGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline/60 backdrop-blur-xl md:grid-cols-4">
          {STATS.map((stat) => (
            <RevealChild
              key={stat.label}
              className="flex flex-col items-center justify-center gap-2 bg-card/70 px-4 py-8 text-center"
            >
              <span className="font-display text-4xl font-bold text-white md:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-amber">
                {stat.label}
              </span>
            </RevealChild>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
