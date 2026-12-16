import { ArrowDownToLine, ArrowUpRight, Award, CalendarDays, Eye } from "lucide-react"

type Certificate = {
  title: string
  issuer: string
  recipient?: string
  category: string
  completedAt: string
  program?: string
  partner?: string
  credential?: string
  duration?: string
  focus?: string
  details?: string
  previewImage?: string
  originalPdf?: string
  fileStatus?: "needs-reupload"
  featured: boolean
}

function formatCompletionDate(value: string) {
  if (value.length !== 10 || value.slice(4, 5) !== "-" || value.slice(7, 8) !== "-") return value

  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`))
}

export function CertificateCard({ certificate }: { certificate: Certificate }) {
  const viewHref =
    certificate.previewImage ||
    (certificate.fileStatus === "needs-reupload" ? undefined : certificate.originalPdf)

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-card/90 transition duration-300 hover:-translate-y-1 hover:border-amber/50 hover:shadow-[0_18px_55px_-28px_rgba(var(--glow-rgb),0.45)] ${
        certificate.featured ? "lg:col-span-2" : ""
      }`}
    >
      <div
        className={`relative flex aspect-[1.65/1] items-center justify-center overflow-hidden border-b border-hairline bg-background/70 ${
          certificate.featured ? "lg:aspect-[2.25/1]" : ""
        }`}
      >
        {certificate.previewImage ? (
          <a
            href={certificate.previewImage}
            target="_blank"
            rel="noreferrer"
            className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-amber"
            aria-label={`Enlarge preview of ${certificate.title}`}
          >
            <img
              src={certificate.previewImage}
              alt={`Certificate preview: ${certificate.title}, issued by ${certificate.issuer}`}
              loading={certificate.featured ? "eager" : "lazy"}
              decoding="async"
              className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-hairline bg-background/90 px-3 py-2 font-sans text-xs font-medium text-foreground shadow-sm">
              <Eye aria-hidden="true" className="size-4 text-amber" />
              Enlarge preview
            </span>
          </a>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex size-12 items-center justify-center rounded-full border border-amber/25 bg-amber-soft text-amber">
              <Award aria-hidden="true" className="size-5" />
            </div>
            <div className="max-w-sm">
              <p className="font-sans text-sm font-semibold leading-relaxed text-foreground">
                Certificate image preview unavailable
              </p>
              <p className="mt-1 font-sans text-sm leading-relaxed text-muted-foreground">
                {certificate.fileStatus === "needs-reupload"
                  ? "The attached PDF is damaged and has been disabled. Upload a fresh original file to restore viewing and download links."
                  : certificate.originalPdf
                    ? "The supplied PDF is linked below; add a preview image to show it in the gallery."
                    : "An original certificate file has not been supplied yet."}
              </p>
            </div>
          </div>
        )}
        {certificate.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-amber/30 bg-background/95 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-amber">
            Newest credential
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-amber-soft px-3 py-1 font-mono text-[11px] leading-relaxed text-amber">
            {certificate.category}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <CalendarDays aria-hidden="true" className="size-3.5" />
            {formatCompletionDate(certificate.completedAt)}
          </span>
        </div>

        <h3 className="font-display text-lg font-semibold leading-snug text-foreground text-balance sm:text-xl">
          {certificate.title}
        </h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-amber/90">
          {certificate.issuer}
        </p>
        {certificate.recipient && (
          <p className="mt-1 font-sans text-sm leading-relaxed text-muted-foreground">
            Recipient: {certificate.recipient}
          </p>
        )}

        {(certificate.program || certificate.partner || certificate.credential || certificate.duration || certificate.focus) && (
          <dl className="mt-4 grid gap-x-4 gap-y-2 border-t border-hairline pt-4 font-sans text-sm sm:grid-cols-2">
            {certificate.program && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted-foreground">Programme</dt>
                <dd className="mt-0.5 leading-relaxed text-foreground">{certificate.program}</dd>
              </div>
            )}
            {certificate.partner && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted-foreground">Programme partner</dt>
                <dd className="mt-0.5 leading-relaxed text-foreground">{certificate.partner}</dd>
              </div>
            )}
            {certificate.credential && (
              <div>
                <dt className="text-xs text-muted-foreground">Credential</dt>
                <dd className="mt-0.5 leading-relaxed text-foreground">{certificate.credential}</dd>
              </div>
            )}
            {certificate.duration && (
              <div>
                <dt className="text-xs text-muted-foreground">Duration</dt>
                <dd className="mt-0.5 leading-relaxed text-foreground">{certificate.duration}</dd>
              </div>
            )}
            {certificate.focus && (
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted-foreground">Focus</dt>
                <dd className="mt-0.5 leading-relaxed text-foreground">{certificate.focus}</dd>
              </div>
            )}
          </dl>
        )}

        {certificate.details && (
          <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
            {certificate.details}
          </p>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {viewHref ? (
            <a
              href={viewHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-amber px-4 py-2 font-sans text-sm font-semibold text-background transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              View Certificate
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          ) : (
            <span className="inline-flex min-h-11 items-center rounded-full border border-hairline px-4 py-2 font-sans text-sm text-muted-foreground">
              {certificate.fileStatus === "needs-reupload" ? "Original PDF needs re-upload" : "Certificate file pending"}
            </span>
          )}
          {certificate.originalPdf && certificate.fileStatus !== "needs-reupload" && (
            <a
              href={certificate.originalPdf}
              download
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-hairline px-4 py-2 font-sans text-sm font-medium text-foreground transition hover:border-amber/50 hover:text-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              <ArrowDownToLine aria-hidden="true" className="size-4" />
              Download PDF
            </a>
          )}
          {certificate.previewImage && !certificate.originalPdf && (
            <span className="self-center font-sans text-xs text-muted-foreground">
              PDF download unavailable
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
