import { PROFILE } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t border-amber/40 px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center text-sm text-muted-foreground md:flex-row md:justify-between md:text-left">
        <p className="font-medium text-foreground/80">
          {PROFILE.name} · {PROFILE.location}
        </p>
        <p className="font-mono text-xs">{PROFILE.university}</p>
        <p>&copy; 2025 {PROFILE.name}. All rights reserved.</p>
      </div>
    </footer>
  )
}
