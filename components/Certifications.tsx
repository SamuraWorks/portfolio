import { Award } from "lucide-react"
import { CERTIFICATIONS, CERT_FOOTNOTE } from "@/lib/constants"
import { SectionHeading } from "./section-heading"
import { RevealGroup, RevealChild, Reveal } from "./reveal"

export function Certifications() {
  return (
    <section className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Continuous Learning" title="Certifications & Learning" />

        <RevealGroup className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5 [&>*]:break-inside-avoid">
          {CERTIFICATIONS.map((cert) => (
            <RevealChild key={cert.institution}>
              <article className="rounded-2xl border border-hairline border-l-2 border-l-amber bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(245,166,35,0.22)]">
                <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-amber-soft">
                  <Award className="h-5 w-5 text-amber" />
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">
                  {cert.institution}
                </h3>
                <p className="mt-2 font-serif leading-relaxed text-muted-foreground">
                  {cert.area}
                </p>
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
