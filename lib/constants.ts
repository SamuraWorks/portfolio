import type {
  BuildingCard,
  Certification,
  ExperienceEntry,
  Project,
  SkillGroup,
  Stat,
  TimelineStop,
} from "./types"

export const PROFILE = {
  name: "Samuel Samura",
  monogram: "SS",
  headline:
    "Electrical & Electronics Engineering Student | Software Engineer | AI & Climate-Tech Innovator | Co-Founder & Project Lead, GreenShift Climate Innovation",
  location: "Freetown, Sierra Leone",
  origin:
    "Born in Ganya Village, Falaba District — Raised in Kabala, Koinadugu District, Northern Sierra Leone",
  phone: "+232 79 630 777",
  phoneHref: "tel:+23279630777",
  email: "samuel540wisesamura@gmail.com",
  github: "https://github.com/SamuraWorks",
  linkedin: "https://www.linkedin.com/in/samuel-samura-606278292",
  university: "Fourah Bay College, University of Sierra Leone",
} as const

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Story", href: "#story" },
  { label: "Contact", href: "#contact" },
]

export const HERO = {
  headline: "Engineering Technology for Africa's Future",
  roles: [
    "Software Engineer",
    "Climate Innovator",
    "Embedded Systems Builder",
    "AI Product Creator",
  ],
  body: "I build intelligent software, climate-tech solutions, and digital platforms that create measurable impact across education, sustainability, and emerging technologies — from Fourah Bay College to the world.",
  openTo: [
    { emoji: "🔬", label: "Research Collaborations" },
    { emoji: "💼", label: "Internships" },
    { emoji: "🌍", label: "Grant-Funded Projects" },
    { emoji: "🤝", label: "Co-Founders" },
  ],
  badge: "🏆 MOCTI Hackathon Finalist · National",
}

export const MARQUEE_ITEMS = [
  "GreenShift Climate Innovation",
  "MOCTI Hackathon Finalist",
  "Fourah Bay College",
  "Sierra Electric Technologies",
  "CareerPilot Salone",
  "WataWatch Salone",
  "Syscend",
]

export const STATS: Stat[] = [
  { value: 25, suffix: "+", label: "Professional Certifications" },
  { value: 4, suffix: "+", label: "Major Innovation Projects" },
  { value: 1, suffix: "", label: "National Hackathon Finalist" },
  { value: 100, suffix: "+", label: "Young People Impacted" },
]

export const STORY_TITLE = "From Ganya Village to Building Tech for Africa"

export const STORY_PARAGRAPHS = [
  "My name is Samuel Samura — an Electrical and Electronics Engineering student, technology enthusiast, and innovation-driven problem solver from Sierra Leone.",
  "I was born in Ganya Village, Falaba District, Northern Sierra Leone, and raised in Kabala, Koinadugu District. Growing up in communities where access to technology and modern infrastructure was limited, I developed a deep curiosity about how things work and how innovation can solve real-world problems.",
  "My educational journey began at Nazareth House Apostolate Primary School in Kabala, where I built a strong foundation in learning and discipline. I later attended Kabala Secondary School before proceeding to Kabala Christian Secondary School in 2017 to pursue my secondary education in the science stream. During these years, my fascination with mathematics, physics, electricity, and technology grew — inspiring my ambition to become an engineer.",
  "Today, I am a fourth-year Electrical and Electronics Engineering student at Fourah Bay College, University of Sierra Leone, specializing in Computer and Communication Engineering. My studies have expanded my interests into software engineering, artificial intelligence, embedded systems, communication technologies, renewable energy, and innovation-driven development.",
  "What started as curiosity across two Northern Sierra Leone communities — Ganya Village in Falaba District and Kabala in Koinadugu District — has grown into a mission to use technology, engineering, and innovation to create practical solutions that improve lives across Sierra Leone and Africa.",
]

export const STORY_PULL_QUOTE =
  "What started as curiosity across two Northern communities has grown into a mission."

export const TIMELINE_STOPS: TimelineStop[] = [
  { title: "Born in Ganya Village, Falaba District", detail: "Northern Sierra Leone" },
  { title: "Raised in Kabala, Koinadugu District" },
  { title: "Nazareth House Apostolate Primary School", detail: "Kabala" },
  { title: "Kabala Secondary School" },
  { title: "Kabala Christian Secondary School", detail: "Science Stream, 2017" },
  {
    title: "Fourah Bay College, University of Sierra Leone",
    detail: "Electrical & Electronics Engineering — Computer & Communication Specialization",
  },
  { title: "Co-Founded GreenShift Climate Innovation" },
  { title: "MOCTI Big 5 AI & Blockchain Hackathon", detail: "National Finalist" },
  { title: "Now: Building Technology for Africa" },
]

export const BUILDING_CARDS: BuildingCard[] = [
  {
    emoji: "🌱",
    title: "GreenShift Smart Farm Project",
    description:
      "IoT-powered precision agriculture system with LoRa sensors, AI crop advisory, and USSD farmer alerts for Sierra Leone smallholder farmers.",
    stack: ["Arduino", "LoRaWAN", "Python", "Next.js"],
    statusLabel: "In Active Development",
    tone: "active",
  },
  {
    emoji: "🏫",
    title: "Syscend — School Management SaaS",
    description:
      "Multi-tenant platform digitizing academic administration across Sierra Leone schools.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Supabase"],
    statusLabel: "In Development",
    tone: "development",
  },
]

export const PROJECTS: Project[] = [
  {
    name: "GreenShift Climate Innovation",
    role: "Co-Founder & Project Lead",
    supportedBy: "Sierra Electric Technologies",
    logo: "/greenshift-logo.png",
    description:
      "A climate innovation initiative empowering young people to build solutions in renewable energy, e-waste management, environmental sustainability, and climate resilience.",
    tags: ["Climate Tech", "IoT", "Renewable Energy", "Youth Empowerment"],
    statusLabel: "Active",
    tone: "active",
    links: [
      { label: "View Project", href: "#contact" },
      { label: "Case Study", href: "#contact" },
    ],
    featured: true,
  },
  {
    name: "CareerPilot Salone",
    role: "Creator & Lead Developer",
    description:
      "An AI-powered career guidance platform helping Sierra Leonean students and graduates discover educational pathways, skills, scholarships, and employment opportunities.",
    tags: ["AI", "Education Tech", "Next.js", "NLP"],
    badge: "🏆 MOCTI Big 5 Hackathon Finalist",
    statusLabel: "Finalist Build",
    tone: "finalist",
  },
  {
    name: "WataWatch Salone",
    role: "Lead Engineer",
    description:
      "A smart flood detection and early warning system combining sensors, AI prediction, and local-language alerts to help communities prepare for flood risks.",
    tags: ["IoT", "Arduino", "AI", "Disaster Resilience", "Embedded Systems"],
    statusLabel: "Prototype",
    tone: "prototype",
  },
  {
    name: "Syscend",
    role: "Founder & Lead Developer",
    description:
      "A modern school management SaaS platform digitizing academic administration, student records, communication, and reporting for Sierra Leone schools.",
    tags: ["SaaS", "Next.js", "NestJS", "PostgreSQL"],
    statusLabel: "In Development",
    tone: "development",
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Software Engineering",
    skills: [
      "TypeScript",
      "JavaScript",
      "Python",
      "SQL",
      "Next.js",
      "React",
      "NestJS",
      "Supabase",
      "REST APIs",
      "Tailwind CSS",
      "Git",
      "GitHub",
    ],
  },
  {
    title: "Hardware & Embedded Systems",
    skills: [
      "Arduino",
      "Embedded Systems",
      "IoT",
      "Circuit Design",
      "LoRaWAN",
      "Communication Systems",
      "Sensor Integration",
    ],
  },
  {
    title: "Emerging Technologies",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Climate Technology",
      "Data Analysis",
      "Blockchain Fundamentals",
      "USSD Systems",
    ],
  },
]

export const EXPERIENCE: ExperienceEntry[] = [
  {
    org: "GreenShift Climate Innovation",
    role: "Co-Founder & Project Lead",
    period: "2025 – Present",
    logo: "/greenshift-logo.png",
    description:
      "Co-founded and lead a youth-driven climate innovation initiative focused on renewable energy, e-waste management, and community environmental education across Sierra Leone.",
  },
  {
    org: "Sierra Electric Technologies",
    role: "Administrative Intern",
    period: "2025 – Present",
    logo: "/sierra-electric-logo.png",
    description:
      "Support operations, project documentation, and coordination across engineering and innovation teams at Sierra Leone's electric vehicle and renewable energy technology company.",
  },
  {
    org: "MOCTI Big 5 AI & Blockchain Hackathon",
    role: "National Finalist",
    period: "2025",
    description:
      "Selected as a national finalist for CareerPilot Salone, competing in Sierra Leone's most prestigious technology and innovation hackathon under the Ministry of Communication, Technology and Innovation.",
  },
]

export const CERTIFICATIONS: Certification[] = [
  {
    institution: "Cisco Networking Academy",
    area: "Networking & Cybersecurity Fundamentals",
  },
  { institution: "Fortinet", area: "Cybersecurity Certifications" },
  { institution: "Arizona State University", area: "MOOC Programs" },
  { institution: "UNITAR", area: "Climate & Sustainability Certifications" },
  { institution: "Saylor Academy", area: "Computer Science & Technology" },
]

export const CERT_FOOTNOTE =
  "25+ certifications across networking, cybersecurity, climate, software engineering, and emerging technologies."

export const VISION = {
  title: "Building Technology That Solves Real Problems",
  body: "My focus is on creating scalable, human-centered solutions in education, climate resilience, digital transformation, and emerging technologies — built with engineering precision, grounded in African reality, and designed to improve lives across Sierra Leone and the continent.",
  pillars: [
    { emoji: "🌱", label: "Climate Resilience" },
    { emoji: "🎓", label: "Education Technology" },
    { emoji: "⚡", label: "Renewable Energy" },
  ],
}

export const CONTACT = {
  title: "Let's Build the Future Together",
  statement:
    "If you're working on something that matters in Africa — or anywhere in the world — I'd like to hear about it.",
  responseNote: "Usually responds within 48 hours",
  subjects: [
    "Collaboration",
    "Job / Internship",
    "Grant / Funding Inquiry",
    "Speaking / Event",
    "Other",
  ],
}
