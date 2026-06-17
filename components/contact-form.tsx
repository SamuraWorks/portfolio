"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowRight, Check, Loader2 } from "lucide-react"
import { CONTACT } from "@/lib/constants"

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(1, "Select a subject"),
  message: z.string().min(10, "Tell me a little more (10+ characters)"),
})

type FormValues = z.infer<typeof schema>

const fieldClass =
  "w-full rounded-lg border border-hairline bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-amber focus:ring-1 focus:ring-amber"

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  })

  async function onSubmit(values: FormValues) {
    // Simulated submit — wire to an email service or API route as needed.
    await new Promise((r) => setTimeout(r, 900))
    console.log("[v0] contact form submitted:", values)
    setSent(true)
    reset()
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div>
        <label htmlFor="name" className="sr-only">
          Name
        </label>
        <input id="name" type="text" placeholder="Your name" className={fieldClass} {...register("name")} />
        {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          className={fieldClass}
          {...register("email")}
        />
        {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="subject" className="sr-only">
          Subject
        </label>
        <select
          id="subject"
          defaultValue=""
          className={`${fieldClass} appearance-none`}
          {...register("subject")}
        >
          <option value="" disabled>
            Select a subject…
          </option>
          {CONTACT.subjects.map((s) => (
            <option key={s} value={s} className="bg-card text-foreground">
              {s}
            </option>
          ))}
        </select>
        {errors.subject && <p className="mt-1.5 text-xs text-destructive">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="What would you like to build together?"
          className={`${fieldClass} resize-none`}
          {...register("message")}
        />
        {errors.message && <p className="mt-1.5 text-xs text-destructive">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting || sent}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : sent ? (
          <>
            <Check className="h-4 w-4" />
            Message Sent
          </>
        ) : (
          <>
            Send Message
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  )
}
