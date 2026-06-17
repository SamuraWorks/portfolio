import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Playfair_Display, DM_Sans, Lora, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { PROFILE } from "@/lib/constants"

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
})
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
})
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
})
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
})

const SITE_URL = "https://samuelsamura.com"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Samuel Samura — Engineer, Software Developer & Climate-Tech Innovator",
  description:
    "Samuel Samura is an Electrical & Electronics Engineering student, software engineer, and climate-tech innovator from Sierra Leone. Co-Founder of GreenShift Climate Innovation and MOCTI Hackathon National Finalist.",
  generator: "v0.app",
  applicationName: "Samuel Samura Portfolio",
  authors: [{ name: "Samuel Samura" }],
  keywords: [
    "Samuel Samura",
    "Sierra Leone engineer",
    "climate tech Africa",
    "GreenShift Climate Innovation",
    "Fourah Bay College",
    "software engineer",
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
      "Founder, engineer, and climate-tech innovator from Sierra Leone building intelligent software and climate solutions with measurable impact.",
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
      "Founder, engineer, and climate-tech innovator from Sierra Leone building intelligent software and climate solutions.",
    images: ["/og-image.png"],
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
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
    jobTitle: "Electrical & Electronics Engineering Student, Software Engineer, Climate-Tech Innovator",
    url: SITE_URL,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    image: `${SITE_URL}/samuel-samura.png`,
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
      className={`${playfair.variable} ${dmSans.variable} ${lora.variable} ${jetbrains.variable} bg-background`}
      suppressHydrationWarning
    >
      <head>
        <script
          // theme bootstrap: avoid flash, default dark, honor stored preference
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='light'){document.documentElement.classList.add('light')}else{document.documentElement.classList.remove('light')}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
