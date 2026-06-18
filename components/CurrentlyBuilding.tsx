import { BUILDING_CARDS } from "@/lib/constants"
import { SectionHeading } from "./section-heading"
import { StatusBadge } from "./status-badge"
import { RevealGroup, RevealChild } from "./reveal"

export function CurrentlyBuilding() {
  return (
    <section className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Live"
          title="Currently Building"
          subtitle="A live look at active projects — because the best portfolios feel alive, not static."
        />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {BUILDING_CARDS.map((card) => (
            <RevealChild key={card.title}>
              <article className="group h-full rounded-2xl border border-hairline border-l-2 border-l-amber bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(var(--glow-rgb),0.25)] sm:p-7">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h3 className="flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
                    <span aria-hidden="true" className="text-2xl">
                      {card.emoji}
                    </span>
                    {card.title}
                  </h3>
                </div>
                <p className="font-serif leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {card.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-hairline bg-background/50 px-2.5 py-1 font-mono text-xs text-foreground/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6">
                  <StatusBadge tone={card.tone} label={card.statusLabel} />
                </div>
              </article>
            </RevealChild>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
