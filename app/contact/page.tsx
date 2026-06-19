import type { Metadata } from "next"
import { Contact } from "@/components/Contact"

export const metadata: Metadata = {
  title: "Contact Samuel Samura — Let's Build the Future Together",
  description: "Get in touch with Samuel Samura for speaking opportunities, collaborations, internships, or climate-tech projects.",
}

export default function ContactPage() {
  return <Contact />
}
