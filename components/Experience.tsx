import Image from "next/image"
import { EXPERIENCE } from "@/lib/constants"
import { SectionHeading } from "./section-heading"
import { Reveal } from "./reveal"

export function Experience() {
  return (
    <section className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Track Record" title="Where I've Built" />

        <div className="relative mt-14">
          {/* center line on desktop, left line on mobile */}
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-0 h-full w-px bg-hairline md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-10">
            {EXPERIENCE.map((entry, i) => {
              const isLeft = i % 2 === 0
              return (
                <li key={entry.org} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-2 grid h-4 w-4 place-items-center md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="absolute h-4 w-4 rounded-full bg-amber/25 blur-[3px]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber ring-2 ring-background" />
                  </span>

                  <Reveal
                    className={`pl-9 md:w-1/2 md:pl-0 ${
                      isLeft
                        ? "md:pr-12 md:text-right"
                        : "md:ml-auto md:pl-12"
                    }`}
                  >
                    <div className="rounded-2xl border border-hairline bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(34,211,238,0.2)]">
                      <div
                        className={`flex items-center gap-3 ${
                          isLeft ? "md:flex-row-reverse md:text-right" : ""
                        }`}
                      >
                        {entry.logo && (
                          <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border border-hairline bg-background">
                            <Image
                              src={entry.logo || "/placeholder.svg"}
                              alt={`${entry.org} logo`}
                              width={48}
                              height={48}
                              className="h-full w-full object-contain p-1"
                            />
                          </span>
                        )}
                        <h3 className="font-display text-xl font-bold text-foreground">
                          {entry.org}
                        </h3>
                      </div>
                      <p className="mt-2 font-mono text-sm text-amber">
                        {entry.role}
                        {entry.period ? ` · ${entry.period}` : ""}
                      </p>
                      <p className="mt-3 font-serif leading-relaxed text-muted-foreground">
                        {entry.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
