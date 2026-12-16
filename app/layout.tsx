import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import "./globals.css"
import { PROFILE } from "@/lib/constants"
import { BackgroundGlows } from "@/components/background-glows"
import { Nav } from "@/components/Nav"
import { Footer } from "@/components/Footer"
import { CustomCursor } from "@/components/custom-cursor"

const SITE_URL = "https://samuelsamura.com"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Samuel Samura — Engineering Student, Software Developer & Climate-Tech Innovator",
  description:
    "Samuel Samura is an Electrical & Electronics Engineering student, software developer, and climate-tech innovator from Sierra Leone. Co-Founder of GreenShift Climate Innovation and MOCTI Hackathon National Finalist.",
  generator: "v0.app",
  applicationName: "Samuel Samura Portfolio",
  authors: [{ name: "Samuel Samura" }],
  keywords: [
    "Samuel Samura",
    "Sierra Leone engineering student",
    "climate tech Africa",
    "GreenShift Climate Innovation",
    "Fourah Bay College",
    "software developer",
    "AI",
    "embedded systems",
    "MOCTI Hackathon",
  ],
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Samuel Samura — Engineering Technology for Africa's Future",
    description:
      "Engineering student, software developer, and climate-tech innovator from Sierra Leone building intelligent software and climate solutions with measurable impact.",
    siteName: "Samuel Samura",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Samuel Samura — Engineering Technology for Africa's Future",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Samuel Samura — Engineering Technology for Africa's Future",
    description:
      "Engineering student, software developer, and climate-tech innovator from Sierra Leone building intelligent software and climate solutions.",
    images: ["/og-image.png"],
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0f1d",
  colorScheme: "dark light",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: "Electrical & Electronics Engineering Student, Software Developer, Climate-Tech Innovator",
    url: SITE_URL,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20260703_042354_068-9sFysqASKcfHiZOtL0fmZOAVdCc30C.jpg",
    sameAs: [PROFILE.github, PROFILE.linkedin],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Freetown",
      addressCountry: "Sierra Leone",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PROFILE.university,
    },
    worksFor: {
      "@type": "Organization",
      name: "GreenShift Climate Innovation",
    },
    knowsAbout: [
      "Software Engineering",
      "Artificial Intelligence",
      "Climate Technology",
      "Embedded Systems",
      "Renewable Energy",
    ],
  }

  return (
    <html
      lang="en"
      className="bg-background dark"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,100..1000;1,100..1000&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Lora:ital,wght@0,400..700;1,400..700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased relative min-h-screen">
        <BackgroundGlows />
        <CustomCursor />
        <Nav />
        <main>{children}</main>
        <Footer />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
