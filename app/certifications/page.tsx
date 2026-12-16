import type { Metadata } from "next"
import { Certifications } from "@/components/Certifications"

export const metadata: Metadata = {
  title: "Certificates & Credentials — Samuel Samura",
  description:
    "Explore Samuel Samura's certificates in cybersecurity, engineering, climate innovation, data analysis, and entrepreneurship. View certificate images or open and download available originals.",
}

export default function CertificationsPage() {
  return <Certifications />
}
