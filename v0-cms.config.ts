import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

const credential = z.object({
  title: z.string().min(1),
  issuer: z.string().min(1),
  recipient: z.string().optional(),
  category: z.enum([
    "Artificial Intelligence & Automation",
    "Cybersecurity",
    "Software Development",
    "Networking & IT",
    "Data Analysis",
    "Entrepreneurship & Innovation",
    "Project Management",
    "Climate & Sustainability",
    "Other",
  ]),
  completedAt: fields.text().meta({ title: "Completion date" }),
  program: z.string().optional(),
  partner: z.string().optional(),
  credential: z.string().optional(),
  duration: z.string().optional(),
  focus: z.string().optional(),
  details: z.string().optional(),
  previewImage: fields.image().optional().meta({
    title: "Certificate preview image",
    description: "Store preview images in public/certificates/previews; upload the real certificate artwork only.",
  }),
  originalPdf: z.string().optional().meta({
    title: "Original PDF path",
    description: "Public URL path for this certificate's matching original, e.g. /certificates/originals/descriptive-name.pdf.",
  }),
  featured: z.boolean().default(false),
})

export default defineConfig({
  assetsDir: "public/certificates/previews",
  collections: {
    certificates: defineCollection({
      label: "Certificates",
      body: false,
      titleField: "title",
      schema: z.object({
        title: z.string().min(1),
        status: z.enum(["draft", "published"]).default("published"),
        credentials: z.array(credential).default([]),
      }),
    }),
  },
})
