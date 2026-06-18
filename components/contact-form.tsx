"use client"

import { useState, useEffect, useRef } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { ArrowRight, Check, Loader2, Mail, MessageSquare } from "lucide-react"
import { CONTACT, PROFILE } from "@/lib/constants"

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Enter a valid email address"),
  subject: z.string().min(1, "Select a subject"),
  message: z.string().min(10, "Tell me a little more (10+ characters)"),
})

type FormValues = z.infer<typeof schema>

const TEMPLATES: Record<string, string> = {
  "Collaboration": "Hi Samuel,\n\nI came across your portfolio and am highly interested in your work. I'd love to collaborate on a project related to...",
  "Job / Internship": "Hi Samuel,\n\nI am reaching out regarding a job/internship opportunity that aligns with your software engineering and hardware background. Let's discuss...",
  "Grant / Funding Inquiry": "Hello Samuel,\n\nI am interested in your project, GreenShift Climate Innovation, and would like to inquire about providing grants or funding support...",
  "Speaking / Event": "Dear Samuel,\n\nWe would love to invite you to speak at our upcoming event regarding technology and climate innovation...",
  "Other": "Hi Samuel,\n\nI wanted to reach out regarding..."
}

const fieldClass =
  "w-full rounded-lg border border-hairline bg-background/60 px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-amber focus:ring-1 focus:ring-amber"

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const [showChannelSelect, setShowChannelSelect] = useState(false)
  const [pendingValues, setPendingValues] = useState<FormValues | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  })

  const selectedSubject = watch("subject")
  const currentMessage = watch("message")
  const currentName = watch("name")
  const currentEmail = watch("email")
  const prevSubjectRef = useRef("")

  useEffect(() => {
    if (selectedSubject && selectedSubject !== prevSubjectRef.current) {
      const template = TEMPLATES[selectedSubject]
      if (template) {
        const isMessageEmpty = !currentMessage || currentMessage.trim() === ""
        const isCurrentAMappingTemplate = Object.values(TEMPLATES).some(
          (t) => currentMessage?.trim() === t.trim()
        )
        if (isMessageEmpty || isCurrentAMappingTemplate) {
          setValue("message", template, { shouldValidate: true })
        }
      }
      prevSubjectRef.current = selectedSubject
    }
  }, [selectedSubject, currentMessage, setValue])

  const cleanPhone = PROFILE.phone.replace(/[^0-9]/g, "")
  const emailAddress = PROFILE.email

  const handleQuickWhatsApp = () => {
    if (!selectedSubject) return
    const messageToSend = currentMessage || TEMPLATES[selectedSubject] || ""
    const namePart = currentName ? `*Name:* ${currentName}\n` : ""
    const emailPart = currentEmail ? `*Email:* ${currentEmail}\n` : ""
    const textPayload = `*Portfolio Contact Request*\n\n${namePart}${emailPart}*Subject:* ${selectedSubject}\n\n*Message:*\n${messageToSend}`
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(textPayload)}`, "_blank")
    finalizeSubmission()
  }

  const handleQuickEmail = () => {
    if (!selectedSubject) return
    const messageToSend = currentMessage || TEMPLATES[selectedSubject] || ""
    const subjectLine = `[Portfolio Contact] ${selectedSubject}${currentName ? ` from ${currentName}` : ""}`
    const namePart = currentName ? `Name: ${currentName}\n` : ""
    const emailPart = currentEmail ? `Email: ${currentEmail}\n` : ""
    const bodyText = `${namePart}${emailPart}Subject: ${selectedSubject}\n\nMessage:\n${messageToSend}`
    window.open(`mailto:${emailAddress}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`, "_blank")
    finalizeSubmission()
  }

  async function onSubmit(values: FormValues) {
    setPendingValues(values)
    setShowChannelSelect(true)
  }

  const handleSendEmail = () => {
    if (!pendingValues) return
    const subjectLine = `[Portfolio Contact] ${pendingValues.subject} from ${pendingValues.name}`
    const bodyText = `Name: ${pendingValues.name}\nEmail: ${pendingValues.email}\nSubject: ${pendingValues.subject}\n\nMessage:\n${pendingValues.message}`
    window.open(`mailto:${emailAddress}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyText)}`, "_blank")
    finalizeSubmission()
  }

  const handleSendWhatsApp = () => {
    if (!pendingValues) return
    const textPayload = `*Portfolio Contact Request*\n\n*Name:* ${pendingValues.name}\n*Email:* ${pendingValues.email}\n*Subject:* ${pendingValues.subject}\n\n*Message:*\n${pendingValues.message}`
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(textPayload)}`, "_blank")
    finalizeSubmission()
  }

  const finalizeSubmission = () => {
    setSent(true)
    setShowChannelSelect(false)
    setPendingValues(null)
    reset()
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div className="relative">
      {showChannelSelect && pendingValues && (
        <div className="absolute inset-0 z-10 flex flex-col justify-center items-center rounded-2xl bg-card/95 backdrop-blur-md p-6 text-center animate-in fade-in zoom-in-95 duration-200">
          <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
            Choose Delivery Channel
          </h3>
          <p className="text-xs text-muted-foreground mb-6">
            Would you like to send this message to Samuel via WhatsApp or Email?
          </p>
          <div className="w-full space-y-3">
            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] text-white px-5 py-3 text-sm font-semibold transition-all hover:bg-[#20ba59] hover:-translate-y-0.5"
            >
              <MessageSquare className="h-4 w-4" />
              Send via WhatsApp
            </button>
            <button
              type="button"
              onClick={handleSendEmail}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-amber/90 hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Send via Email
            </button>
            <button
              type="button"
              onClick={() => {
                setShowChannelSelect(false)
                setPendingValues(null)
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-hairline bg-transparent px-5 py-3 text-sm font-semibold text-foreground/85 transition-all hover:bg-muted"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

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

        {selectedSubject && (
          <div className="rounded-xl border border-hairline bg-card/60 p-4 space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-amber font-semibold tracking-wider uppercase flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse" />
                Ready Message Draft
              </span>
              <span className="text-[10px] text-muted-foreground font-mono">
                Skip form validation
              </span>
            </div>
            
            <div className="rounded-lg bg-background/80 border border-hairline p-2.5 text-xs text-muted-foreground max-h-24 overflow-y-auto font-mono whitespace-pre-wrap select-all">
              {`Subject: [Portfolio Contact] ${selectedSubject}${currentName ? ` from ${currentName}` : ""}\n\n${currentMessage || TEMPLATES[selectedSubject] || ""}`}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleQuickWhatsApp}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/30 px-3 py-2.5 text-xs font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                WhatsApp Draft
              </button>
              <button
                type="button"
                onClick={handleQuickEmail}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber/10 hover:bg-amber/20 text-amber border border-amber/30 px-3 py-2.5 text-xs font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <Mail className="h-3.5 w-3.5" />
                Email Draft
              </button>
            </div>
          </div>
        )}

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
    </div>
  )
}
