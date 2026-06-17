import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { PROJECTS } from "@/lib/constants"
import type { Project } from "@/lib/types"
import { SectionHeading } from "./section-heading"
import { StatusBadge } from "./status-badge"
import { Reveal, RevealGroup, RevealChild } from "./reveal"

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md border border-hairline bg-background/40 px-2.5 py-1 font-mono text-xs text-foreground/70"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-hairline border-l-2 border-l-amber bg-card p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_50px_-16px_rgba(245,166,35,0.3)] sm:p-10">
      <div className="pointer-events-none absolute inset-0 dot-grid" />
      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-amber-soft px-3 py-1 font-mono text-xs uppercase tracking-wider text-amber">
              {project.role}
            </span>
            <StatusBadge tone={project.tone} label={project.statusLabel} />
          </div>
          <h3 className="font-display text-2xl font-bold text-white sm:text-3xl md:text-4xl">
            {project.name}
          </h3>
          {project.supportedBy && (
            <p className="mt-2 text-sm text-muted-foreground">
              Supported by {project.supportedBy}
            </p>
          )}
          <p className="mt-4 max-w-xl font-serif text-base leading-relaxed text-muted-foreground sm:text-lg">
            {project.description}
          </p>
          <div className="mt-6">
            <Tags tags={project.tags} />
          </div>
          {project.links && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.links.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 ${
                    i === 0
                      ? "bg-amber text-primary-foreground"
                      : "border border-amber text-amber hover:bg-amber hover:text-primary-foreground"
                  }`}
                >
                  {link.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="relative hidden lg:block">
          <div
            className="aspect-square rounded-2xl border border-amber/20"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, rgba(45,212,191,0.25), transparent 60%), radial-gradient(circle at 70% 70%, rgba(34,211,238,0.2), transparent 60%)",
            }}
          >
            <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
              {project.logo ? (
                <Image
                  src={project.logo || "/placeholder.svg"}
                  alt={`${project.name} logo`}
                  width={220}
                  height={220}
                  className="h-auto w-full max-w-[220px] object-contain"
                />
              ) : (
                <>
                  <span className="font-display text-6xl text-amber/80">GS</span>
                  <span className="font-mono text-xs uppercase tracking-widest text-foreground/60">
                    Climate Innovation
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-hairline border-l-2 border-l-amber bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_40px_-12px_rgba(245,166,35,0.25)]">
      <div className="mb-3 flex items-start justify-between gap-3">
        <span className="rounded-full bg-amber-soft px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-amber">
          {project.role}
        </span>
        <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-amber" />
      </div>
      <h3 className="font-display text-xl font-bold text-foreground">
        {project.name}
      </h3>
      {project.badge && (
        <p className="mt-2 text-sm font-medium text-amber">{project.badge}</p>
      )}
      <p className="mt-3 flex-1 font-serif text-sm leading-relaxed text-muted-foreground">
        {project.description}
      </p>
      <div className="mt-5">
        <Tags tags={project.tags} />
      </div>
      <div className="mt-5">
        <StatusBadge tone={project.tone} label={project.statusLabel} />
      </div>
    </article>
  )
}

export function Projects() {
  const featured = PROJECTS.find((p) => p.featured)
  const rest = PROJECTS.filter((p) => !p.featured)

  return (
    <section id="projects" className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Work That Matters"
          subtitle="Building at the intersection of engineering, AI, and African reality."
        />

        {featured && (
          <Reveal className="mt-12">
            <FeaturedCard project={featured} />
          </Reveal>
        )}

        <RevealGroup className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <RevealChild key={project.name} className="h-full">
              <ProjectCard project={project} />
            </RevealChild>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
