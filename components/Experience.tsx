import Image from "next/image"
import { cms } from "@/lib/cms"
import { SectionHeading } from "./section-heading"
import { Reveal } from "./reveal"

export async function Experience() {
  const entries = await cms.getEntries("experiences")
  const publishedEntries = entries
    .filter((entry) => entry.data.status === "published")
    .sort((a, b) => a.data.order - b.data.order)

  return (
    <section className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Track Record" title="Where I've Built" />

        <div className="relative mt-14">
          <span
            aria-hidden="true"
            className="absolute left-[7px] top-0 h-full w-px bg-hairline md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="space-y-10">
            {publishedEntries.map((entry, i) => {
              const isLeft = i % 2 === 0
              return (
                <li key={entry.slug} className="relative">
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
                    <article className="rounded-2xl border border-hairline bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(var(--glow-rgb),0.2)]">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {entry.data.title}
                      </h3>
                      <p className="mt-1 font-mono text-sm text-amber">
                        {entry.data.role}
                        {entry.data.period ? ` · ${entry.data.period}` : ""}
                      </p>
                      <p className="mt-3 font-serif leading-relaxed text-muted-foreground">
                        {entry.data.description}
                      </p>
                      {entry.data.gallery.length > 0 && (
                        <div className="mt-6 text-left">
                          <h4 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                            Internship moments
                          </h4>
                          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {entry.data.gallery.map((image) => (
                              <li key={image.src}>
                                <figure>
                                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-hairline bg-background">
                                    <Image
                                      src={image.src}
                                      alt={image.alt}
                                      fill
                                      sizes="(max-width: 640px) 40vw, 180px"
                                      className="object-cover transition-transform duration-300 hover:scale-105"
                                    />
                                  </div>
                                  <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
                                    {image.caption}
                                  </figcaption>
                                </figure>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </article>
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
