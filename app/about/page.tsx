import type { Metadata } from "next"
import { About } from "@/components/About"
import { Experience } from "@/components/Experience"

export const metadata: Metadata = {
  title: "About Samuel Samura — Engineering Student & Climate-Tech Innovator",
  description: "Learn about Samuel Samura's engineering journey, Sierra Electric Technologies internship, and leadership with Syscend and Compassion in Action.",
}

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
    </>
  )
}
