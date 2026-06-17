import { Reveal } from "./reveal"

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: "left" | "center"
}) {
  return (
    <Reveal className={align === "center" ? "flex flex-col items-center text-center" : ""}>
      <div className={`rule-amber mb-5 ${align === "center" ? "mx-auto" : ""}`} />
      {eyebrow && (
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-amber">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-pretty text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
