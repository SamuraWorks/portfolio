import { Award } from "lucide-react"
import { CERTIFICATION_GROUPS, CERT_FOOTNOTE } from "@/lib/constants"
import { SectionHeading } from "./section-heading"
import { RevealGroup, RevealChild, Reveal } from "./reveal"

export function Certifications() {
  return (
    <section className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Continuous Learning" title="Certifications & Learning" />

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATION_GROUPS.map((group) => (
            <RevealChild key={group.category}>
              <article className="flex h-full flex-col rounded-2xl border border-hairline border-l-2 border-l-amber bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(var(--glow-rgb),0.22)]">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-soft shrink-0">
                  <Award className="h-5 w-5 text-amber" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-4">
                  {group.category}
                </h3>
                <ul className="flex-1 space-y-4 font-sans text-sm leading-relaxed">
                  {group.items.map((item) => (
                    <li key={item.title} className="relative pl-5 group/item">
                      <span className="absolute left-0 top-[6px] h-1.5 w-1.5 rounded-full bg-amber transition-transform group-hover/item:scale-125" />
                      <span className="font-semibold text-foreground text-sm block leading-tight">{item.title}</span>
                      <div className="flex flex-wrap gap-x-2 gap-y-0.5 items-center mt-1 font-mono text-[11px] text-amber/80">
                        <span>{item.institution}</span>
                        <span className="text-muted-foreground/40 font-sans">|</span>
                        <span className="text-muted-foreground/75">{item.date}</span>
                      </div>
                      <p className="mt-1.5 font-serif text-xs text-muted-foreground/85 leading-normal">
                        {item.details}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            </RevealChild>
          ))}
        </RevealGroup>

        <Reveal className="mt-8">
          <p className="max-w-2xl font-serif text-lg italic leading-relaxed text-foreground/80">
            {CERT_FOOTNOTE}
          </p>
        </Reveal>
      </div>
    </section>
  )
}

