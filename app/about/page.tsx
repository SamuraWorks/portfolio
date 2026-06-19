import type { Metadata } from "next"
import { About } from "@/components/About"
import { Experience } from "@/components/Experience"
import { Certifications } from "@/components/Certifications"

export const metadata: Metadata = {
  title: "About Samuel Samura — Engineer & Climate-Tech Innovator",
  description: "Learn more about Samuel Samura's background, education at Fourah Bay College, work experience, and professional certifications.",
}

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
      <Certifications />
    </>
  )
}
