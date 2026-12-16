import type {
  BuildingCard,
  CertificationGroup,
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
    "Electrical & Electronics Engineering Student | Climate Innovation | Embedded Systems | AI & IoT",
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
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Certificates", href: "/certifications" },
  { label: "Contact", href: "/contact" },
]

export const HERO = {
  headline: "Engineering Technology for Africa's Future",
  roles: [
    "Electrical & Electronics Engineering Student",
    "Climate Innovator",
    "Embedded Systems Builder",
    "AI & IoT Developer",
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
  "MedFind Salone",
  "Smart Irrigation",
]

export const STATS: Stat[] = [
  { value: 24, suffix: "", label: "Professional Certifications" },
  { value: 8, suffix: "", label: "Major Innovation Projects" },
  { value: 1, suffix: "", label: "National Hackathon Finalist" },
  { value: 100, suffix: "+", label: "Young People Impacted" },
]

export const STORY_TITLE = "From Ganya Village to Building Tech for Africa"

export const STORY_PARAGRAPHS = [
  "My name is Samuel Samura — an Electrical and Electronics Engineering student, technology enthusiast, and innovation-driven problem solver from Sierra Leone.",
  "I was born in Ganya Village, Falaba District, Northern Sierra Leone, and raised in Kabala, Koinadugu District. Growing up in communities where access to technology and modern infrastructure was limited, I developed a deep curiosity about how things work and how innovation can solve real-world problems.",
  "My educational journey began at Nazareth House Apostolate Primary School in Kabala, where I built a strong foundation in learning and discipline. After primary school, I attended Kabala Secondary School for junior secondary education, then continued to Kabala Christian Secondary School for senior secondary school in the science stream. During these years, my fascination with mathematics, physics, electricity, and technology grew — inspiring my ambition to study engineering.",
  "Today, I am a fourth-year Electrical and Electronics Engineering student at Fourah Bay College, University of Sierra Leone, specializing in Computer and Communication Engineering. My studies have expanded my interests into software engineering, artificial intelligence, embedded systems, communication technologies, renewable energy, and innovation-driven development.",
  "What started as curiosity across two Northern Sierra Leone communities — Ganya Village in Falaba District and Kabala in Koinadugu District — has grown into a mission to use technology, engineering, and innovation to create practical solutions that improve lives across Sierra Leone and Africa.",
]

export const STORY_PULL_QUOTE =
  "What started as curiosity across two Northern communities has grown into a mission."

export const TIMELINE_STOPS: TimelineStop[] = [
  { title: "Born in Ganya Village, Falaba District", detail: "Northern Sierra Leone" },
  { title: "Raised in Kabala, Koinadugu District" },
  { title: "Nazareth House Apostolate Primary School", detail: "Completed: 2014" },
  { title: "Kabala Secondary School", detail: "Junior Secondary School, Completed: 2018" },
  { title: "Kabala Christian Secondary School", detail: "Senior Secondary School · Science Stream, Completed: 2021" },
  {
    title: "Fourah Bay College, University of Sierra Leone",
    detail: "BSc in Electrical & Electronics Engineering — Computer & Communication Engineering Option (Expected 2027)",
  },
  { title: "Co-Founded GreenShift Climate Innovation", detail: "2025" },
  { title: "MOCTI Big 5 AI & Blockchain Hackathon", detail: "National Finalist, 2025" },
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
    name: "MedFind Salone — Emergency Hospital Finder",
    role: "Developer & Creator",
    description:
      "Developed an offline-first progressive web application designed to help users locate nearby hospitals quickly during medical emergencies in Sierra Leone. Implemented GPS-based hospital discovery, service filtering (maternity, surgery, oxygen, emergency), SOS emergency mode, and dual-language (English and Krio) support. Designed full offline functionality using local storage and sync logic to ensure usability in low-connectivity areas, and an admin dashboard concept.",
    tags: ["Web Dev", "PWA", "GPS Integration", "Offline Systems", "Civic Health"],
    statusLabel: "Hackathon-ready Prototype",
    tone: "active",
    featured: true,
  },
  {
    name: "CareerPilot Salone — AI Career Guidance Platform",
    role: "Creator & Lead Developer",
    description:
      "Designed an AI-powered career guidance system to help students make informed academic and career decisions. Developed a structured prototype concept for generating personalized career pathways and learning recommendations based on skills and interests to address the lack of career counseling tools in Sierra Leone.",
    tags: ["AI Systems", "EduTech", "Career Guidance", "Youth Empowerment"],
    badge: "🏆 MOCTI Big 5 Hackathon Finalist",
    statusLabel: "Hackathon Finalist Build",
    tone: "finalist",
  },
  {
    name: "Smart Irrigation System",
    role: "Bootcamp Developer",
    description:
      "Developed a smart irrigation system prototype concept aimed at improving water efficiency in agriculture using IoT and embedded systems principles. Applied soil moisture detection logic for automated irrigation decision-making to support sustainable farming practices in rural communities.",
    tags: ["IoT", "Embedded Systems", "Smart Agriculture", "Climate Tech"],
    statusLabel: "Bootcamp Prototype",
    tone: "prototype",
  },
  {
    name: "Digital Ticketing & QR Validation System",
    role: "Developer",
    description:
      "Developed and supported a digital ticketing system used by Keystone One Properties to track ticket sales and validate event entry using QR code scanning. Implemented QR-based verification to prevent duplicate ticket usage and ensure secure entry control during live events.",
    tags: ["QR Systems", "Event Tech", "Data Tracking", "Verification Systems"],
    statusLabel: "Deployed Event System",
    tone: "active",
  },
  {
    name: "Skin by Sarah SL — E-Commerce Platform",
    role: "Frontend Developer",
    description:
      "Built a responsive e-commerce website for a local skincare brand to improve online visibility and product access. Designed product listing pages and navigation structure for improved user experience, supporting the digitization of small business operations.",
    tags: ["Web Dev", "E-Commerce", "UI/UX Design", "Small Business Digitization"],
    statusLabel: "Completed Client Site",
    tone: "active",
  },
  {
    name: "Sierra Electric Technologies Internal Management System",
    role: "Operations Support",
    description:
      "Contributed to internal operational systems supporting project documentation, coordination, and workflow tracking. Assisted in organizing records across multiple engineering and climate innovation projects to improve execution efficiency.",
    tags: ["Project Management", "Operations Systems", "Data Organization"],
    statusLabel: "Internal Operational System",
    tone: "development",
  },
  {
    name: "Deeper Life Youth Kabala Fund Management System",
    role: "Administrative Support",
    description:
      "Assisted in organizing and tracking youth fund records and contributions within a structured administrative system to support transparency and accountability in fund management processes.",
    tags: ["Fund Tracking", "Administration", "Community Management"],
    statusLabel: "Administrative System",
    tone: "development",
  },
  {
    name: "Keystone Raffle Draw Coordination System",
    role: "Event Coordinator",
    description:
      "Supported organization and execution of structured raffle draw systems during live events. Assisted in participant tracking, event logistics, and transparent selection process coordination.",
    tags: ["Event Systems", "Data Handling", "Operational Coordination"],
    statusLabel: "Event Coordination System",
    tone: "active",
  },
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming & Web",
    skills: [
      "Python",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Web Development",
      "E-Commerce Development",
      "UI/UX Layout Structuring",
      "PWA Concepts",
    ],
  },
  {
    title: "Embedded Systems & IoT",
    skills: [
      "Arduino Prototyping",
      "Sensor Integration (e.g. Moisture, Environmental)",
      "Embedded Systems Fundamentals",
      "IoT System Design Concepts",
    ],
  },
  {
    title: "AI, Data & Tools",
    skills: [
      "AI-assisted Workflow Design",
      "Basic Data Analysis Concepts",
      "Problem-solving using AI tools",
      "Git & GitHub",
      "Figma (basic UI design)",
      "QR Code System Workflows",
      "LocalStorage & Offline Web Data",
    ],
  },
  {
    title: "Engineering & Leadership",
    skills: [
      "Real-world System Design",
      "Workflow & Process Design",
      "Problem Decomposition",
      "Team Coordination & Project Leadership",
      "Climate Innovation Management",
      "Hackathon Collaboration",
      "Community Coordination",
    ],
  },
  {
    title: "Languages",
    skills: ["English (Fluent)", "Krio (Native)"],
  },
]

export const EXPERIENCE: ExperienceEntry[] = [
  {
    org: "Sierra Electric Technologies",
    role: "Administrative Intern",
    period: "2025 – Present",
    description:
      "Support internal operations, project documentation, reporting, and coordination across engineering and innovation teams. Track deliverables for climate and technology-based projects, maintain active project records, and facilitate communication between teams and leadership.",
  },
  {
    org: "GreenShift Climate Innovation",
    role: "Co-Founder & Project Lead",
    period: "2025 – Present",
    description:
      "Co-founded and currently lead a youth-driven initiative focused on climate solutions and sustainable development. Coordinate program activities across renewable energy, e-waste management, and environmental education, and lead collaborations with stakeholders.",
  },
  {
    org: "Keystone One Properties",
    role: "Administrative Support",
    period: "2026",
    description:
      "Provided administrative and operational support within a property management environment. Assisted in organizing records, documentation, and office coordination tasks, and supported communication between staff and clients.",
  },
  {
    org: "Anti-Corruption Commission Sierra Leone",
    role: "Community Volunteer",
    period: "2021",
    description:
      "Participated in community outreach activities focused on anti-corruption awareness and civic education. Engaged with local communities to promote transparency and responsible citizenship.",
  },
  {
    org: "Christian Relief Services — AYFS Program",
    role: "Community Health Volunteer",
    period: "2018 – 2021",
    description:
      "Supported adolescent and youth-focused health outreach programs. Assisted in community engagement and awareness campaigns on youth health services, and contributed to data collection and field support.",
  },
]

export const CERTIFICATION_GROUPS: CertificationGroup[] = [
  {
    category: "Cybersecurity & Networking",
    items: [
      {
        title: "Fortinet Certified Fundamentals in Cybersecurity",
        institution: "Fortinet Training Institute",
        date: "Oct 19, 2025 – Oct 19, 2027",
        details: "Credential includes foundational cybersecurity principles and threat protection concepts."
      },
      {
        title: "Introduction to Cybersecurity",
        institution: "Cisco Networking Academy",
        date: "Oct 20, 2025",
        details: "Covers basic cybersecurity concepts, attacks, and defense strategies."
      },
      {
        title: "Introduction to Cyber Security",
        institution: "The Open University (FutureLearn)",
        date: "Oct 19, 2025",
        details: "Accredited by IISP & NCSC. Duration: 8 weeks. Completed with a 99% overall score."
      },
      {
        title: "Networking Basics",
        institution: "Cisco Networking Academy",
        date: "Oct 21, 2025",
        details: "Covers core networking principles and infrastructure concepts."
      },
      {
        title: "Introduction to Internet of Things (IoT) and Digital Transformation",
        institution: "Cisco Networking Academy",
        date: "Oct 21, 2025",
        details: "Covers IoT systems, smart devices, and digital transformation concepts."
      },
      {
        title: "Network Technician Career Path Exam",
        institution: "Cisco Networking Academy",
        date: "Oct 23, 2025",
        details: "Advanced networking pathway assessment."
      }
    ]
  },
  {
    category: "Programming & Data Analytics",
    items: [
      {
        title: "Intermediate Python for Data Analysis",
        institution: "Arizona State University / Baobab",
        date: "Sep 2025",
        details: "Duration: 40 hours. Covers NumPy, Pandas, Matplotlib, and Seaborn libraries."
      },
      {
        title: "Introduction to Programming I (CS101)",
        institution: "Saylor Academy",
        date: "Sep 2025",
        details: "Covers fundamental programming logic and Python basics."
      },
      {
        title: "Computer Communications and Networks (CS402)",
        institution: "Saylor Academy",
        date: "Sep 2025",
        details: "Duration: 38 hours. Completed with a grade of 75%."
      },
      {
        title: "GenAI Powered Data Analytics Job Simulation",
        institution: "Tata Group / Forage",
        date: "Nov 2025",
        details: "Includes AI-driven data analysis, business reporting, and predictive modeling."
      }
    ]
  },
  {
    category: "Project Management & Leadership",
    items: [
      {
        title: "Fundamentals of Project Management",
        institution: "Arizona State University / Baobab",
        date: "Sep 2025",
        details: "Duration: 24 hours. Covers Agile and Waterfall methodologies."
      },
      {
        title: "ESG Job Simulation",
        institution: "Tata Group / Forage",
        date: "Nov 2025",
        details: "Focus on ESG analysis, business evaluation, and sustainability metrics."
      },
      {
        title: "Resilience: Developing Endurance in Transformative Leadership",
        institution: "Mastercard Foundation / Baobab",
        date: "Sep 2025",
        details: "Focus on leadership, resilience, and personal development."
      }
    ]
  },
  {
    category: "Climate, Environment & Sustainability",
    items: [
      {
        title: "Integrating Climate Risk Information into National Adaptation Plans (NAPs)",
        institution: "UNITAR / WMO / GFCS",
        date: "Sep 2025",
        details: "Focus on climate risk planning and national adaptation strategies."
      },
      {
        title: "Becoming a Climate Champion",
        institution: "UNITAR / UN Climate Change / Youth4Capacity",
        date: "Sep 2025",
        details: "Focus on climate action and youth leadership."
      },
      {
        title: "Monitoring Air Pollution Effects",
        institution: "UNECE",
        date: "Sep 2025",
        details: "Covers environmental monitoring and pollution assessment."
      },
      {
        title: "How to Prevent E-Waste?",
        institution: "UNITAR / SCYCLE / UN CC:Learn",
        date: "Sep 2025",
        details: "Covers recycling, reuse, and sustainable waste management."
      },
      {
        title: "Energy Saving at Sea",
        institution: "International Maritime Organization (IMO) / GreenVoyage2050",
        date: "Sep 2025",
        details: "Focus on maritime energy efficiency and sustainability."
      }
    ]
  },
  {
    category: "Additional Certification",
    items: [
      {
        title: "Three Days Worship Conference",
        institution: "VOW Worship Ministry (Makeni, Sierra Leone)",
        date: "Dec 16–18, 2021",
        details: "Certificate of Participation."
      }
    ]
  }
]

export const CERT_FOOTNOTE =
  "24 professional credentials across cybersecurity, networking, software programming, data analysis, project management, climate resilience, entrepreneurship, and sustainability."

export const VISION = {
  title: "Building Technology That Solves Real Problems",
  body: "My focus is on creating scalable, human-centered solutions in education, climate resilience, digital transformation, and emerging technologies — built with engineering precision, grounded in Sierra Leonean reality, and designed to improve lives across Africa.",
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

