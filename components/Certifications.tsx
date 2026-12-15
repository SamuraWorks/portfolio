import { ArrowDownRight, Award } from "lucide-react"
import { cms } from "@/lib/cms"
import { SectionHeading } from "./section-heading"
import { CertificateCard } from "./certificate-card"

export async function Certifications() {
  const entries = await cms.getEntries("certificates")
  const published = entries
    .filter((entry) => entry.data.status === "published")
    .flatMap((entry) => entry.data.credentials)
    .sort((a, b) => Number(b.featured) - Number(a.featured))

  const categories = [...new Set(published.map((certificate) => certificate.category))]

  return (
    <section
      id="certifications"
      className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28"
      aria-label="Certifications and credentials"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Continuous Learning" title="Certifications & Credentials" />

        <div className="mt-8 flex flex-col gap-5 border-y border-hairline py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-amber/25 bg-amber-soft text-amber">
              <Award aria-hidden="true" className="size-5" />
            </div>
            <p className="max-w-xl font-sans text-sm leading-relaxed text-muted-foreground">
              A curated record of professional learning across technology, innovation and sustainable development.
            </p>
          </div>
          <a
            href="#credential-catalog"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 font-sans text-sm font-semibold text-amber underline-offset-4 transition hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber"
          >
            Explore credentials
            <ArrowDownRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div id="credential-catalog" className="mt-10 flex flex-col gap-12">
          {categories.map((category) => {
            const group = published.filter((certificate) => certificate.category === category)
            return (
              <section key={category} aria-label={category}>
                <div className="mb-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl font-semibold text-foreground text-balance sm:text-2xl">
                    {category}
                  </h3>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">
                    {group.length} {group.length === 1 ? "credential" : "credentials"}
                  </span>
                </div>
                <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  {group.map((certificate) => (
                    <CertificateCard
                      key={`${certificate.issuer}-${certificate.title}`}
                      certificate={certificate}
                    />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </div>
    </section>
  )
}
