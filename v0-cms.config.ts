import { z } from "zod"
import { defineCollection, defineConfig, fields } from "v0-cms/config"

const experience = z.object({
  title: z.string().min(1),
  status: z.enum(["draft", "published"]).default("published"),
  role: z.string().min(1),
  order: z.number().default(0),
  period: z.string().optional(),
  description: fields.textarea(),
  gallery: z.array(z.object({
    src: z.string().url(),
    alt: z.string().min(1),
    caption: z.string().min(1),
  })).default([]),
})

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
  fileStatus: z.enum(["needs-reupload"]).optional().meta({
    title: "File status",
    description: "Set when the attached PDF is damaged and must be replaced with a fresh original.",
  }),
  featured: z.boolean().default(false),
})

export default defineConfig({
  assetsDir: "public/certificates/previews",
  collections: {
    experiences: defineCollection({
      label: "Experience",
      body: false,
      titleField: "title",
      schema: experience,
    }),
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
