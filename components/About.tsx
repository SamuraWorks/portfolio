import { STORY_PARAGRAPHS, STORY_PULL_QUOTE, STORY_TITLE } from "@/lib/constants"
import { Reveal } from "./reveal"
import { Timeline } from "./Timeline"

export function About() {
  const [first, ...rest] = STORY_PARAGRAPHS
  const mid = Math.ceil(rest.length / 2)
  const before = rest.slice(0, mid)
  const after = rest.slice(mid)

  return (
    <section id="story" className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-0 dot-grid" />
      <div id="about" className="relative mx-auto max-w-6xl">
        <Reveal>
          <div className="rule-amber mb-5" />
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-amber">
            My Story
          </p>
          <blockquote className="max-w-4xl font-display text-3xl font-bold leading-tight text-balance text-white sm:text-4xl md:text-5xl">
            &ldquo;{STORY_TITLE}&rdquo;
          </blockquote>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
          {/* Timeline left */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <Timeline />
          </Reveal>

          {/* Narrative right */}
          <Reveal delay={0.1}>
            <div className="max-w-2xl">
              <p className="dropcap font-serif text-lg leading-relaxed text-foreground/90">
                {first}
              </p>
              {before.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="mt-5 font-serif text-lg leading-relaxed text-muted-foreground"
                >
                  {p}
                </p>
              ))}

              <blockquote className="my-8 border-l-2 border-amber pl-5 font-display text-xl italic leading-snug text-foreground sm:text-2xl">
                &ldquo;{STORY_PULL_QUOTE}&rdquo;
              </blockquote>

              {after.map((p) => (
                <p
                  key={p.slice(0, 24)}
                  className="mt-5 font-serif text-lg leading-relaxed text-muted-foreground"
                >
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
