import { Mail, MapPin, Phone } from "lucide-react"
import { CONTACT, PROFILE } from "@/lib/constants"
import { SectionHeading } from "./section-heading"
import { Reveal } from "./reveal"
import { ContactForm } from "./contact-form"
import { GithubIcon, LinkedinIcon } from "./brand-icons"

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 px-5 py-24 lg:px-8 lg:py-32">
      <div className="pointer-events-none absolute inset-0 dot-grid" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading eyebrow="Get in Touch" title={CONTACT.title} />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          {/* Left */}
          <Reveal>
            <p className="max-w-xl font-serif text-xl leading-relaxed text-foreground/90">
              {CONTACT.statement}
            </p>

            <ul className="mt-10 space-y-5">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center gap-4 text-foreground/85 transition-colors hover:text-amber"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-card transition-colors group-hover:border-amber">
                    <Mail className="h-5 w-5 text-amber" />
                  </span>
                  <span className="break-all">{PROFILE.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.phoneHref}
                  className="group flex items-center gap-4 text-foreground/85 transition-colors hover:text-amber"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-card transition-colors group-hover:border-amber">
                    <Phone className="h-5 w-5 text-amber" />
                  </span>
                  {PROFILE.phone}
                </a>
              </li>
              <li className="flex items-center gap-4 text-foreground/85">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-card">
                  <MapPin className="h-5 w-5 text-amber" />
                </span>
                {PROFILE.location}
              </li>
            </ul>

            <div className="mt-8 flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-card text-foreground/80 transition-colors hover:border-amber hover:text-amber"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-xl border border-hairline bg-card text-foreground/80 transition-colors hover:border-amber hover:text-amber"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
            </div>

            <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-[#00e676]" />
              {CONTACT.responseNote}
            </p>
          </Reveal>

          {/* Right form */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-hairline bg-card p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
