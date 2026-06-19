import type { Metadata } from "next"
import { Skills } from "@/components/Skills"

export const metadata: Metadata = {
  title: "Skills & Technical Arsenal — Samuel Samura",
  description: "Browse Samuel Samura's technical capabilities, ranging from web engineering and embedded systems to AI, IoT, and leadership.",
}

export default function SkillsPage() {
  return <Skills />
}
