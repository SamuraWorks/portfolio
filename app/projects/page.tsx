import type { Metadata } from "next"
import { Projects } from "@/components/Projects"

export const metadata: Metadata = {
  title: "Projects by Samuel Samura — Work That Matters",
  description: "Explore the innovation projects built by Samuel Samura, including MedFind Salone, CareerPilot Salone, and climate-tech solutions.",
}

export default function ProjectsPage() {
  return <Projects />
}
