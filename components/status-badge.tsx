import type { StatusTone } from "@/lib/types"

const TONE: Record<StatusTone, { dot: string; text: string; ring: string }> = {
  active: { dot: "bg-[#00e676]", text: "text-[#00e676]", ring: "ring-[#00e676]/30" },
  development: { dot: "bg-[#f5a623]", text: "text-amber", ring: "ring-amber/30" },
  finalist: { dot: "bg-[#f5a623]", text: "text-amber", ring: "ring-amber/30" },
  prototype: { dot: "bg-[#3b82f6]", text: "text-[#3b82f6]", ring: "ring-[#3b82f6]/30" },
}

export function StatusBadge({
  tone,
  label,
}: {
  tone: StatusTone
  label: string
}) {
  const t = TONE[tone]
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full bg-background/60 px-3 py-1 font-mono text-xs ring-1 ${t.ring} ${t.text}`}
    >
      <span className={`relative flex h-2 w-2`}>
        {tone === "active" && (
          <span
            className={`absolute inline-flex h-full w-full animate-ping rounded-full ${t.dot} opacity-60`}
          />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${t.dot}`} />
      </span>
      {label}
    </span>
  )
}
