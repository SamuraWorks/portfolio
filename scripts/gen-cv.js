const PDFDocument = require("pdfkit")
const fs = require("fs")

const doc = new PDFDocument({ size: "A4", margins: { top: 50, bottom: 50, left: 50, right: 50 } })
doc.pipe(fs.createWriteStream("public/samuel-samura-cv.pdf"))

const INK = "#1a1a1a"
const ACCENT = "#b45309"
const MUTED = "#555555"

function heading(t) {
  doc.moveDown(0.6)
  doc.fillColor(ACCENT).font("Helvetica-Bold").fontSize(12).text(t.toUpperCase())
  const y = doc.y + 2
  doc.moveTo(50, y).lineTo(545, y).strokeColor(ACCENT).lineWidth(1).stroke()
  doc.moveDown(0.4)
}
function sub(t) {
  doc.fillColor(INK).font("Helvetica-Bold").fontSize(10.5).text(t)
}
function meta(t) {
  doc.fillColor(MUTED).font("Helvetica-Oblique").fontSize(9).text(t)
}
function body(t) {
  doc.fillColor(INK).font("Helvetica").fontSize(9.5).text(t, { lineGap: 1.5 })
}
function bullets(arr) {
  doc.fillColor(INK).font("Helvetica").fontSize(9.5)
  arr.forEach((b) => doc.text("\u2022  " + b, { indent: 6, lineGap: 1.5 }))
}

doc.fillColor(INK).font("Helvetica-Bold").fontSize(22).text("SAMUEL SAMURA")
doc.fillColor(ACCENT).font("Helvetica").fontSize(10).text(
  "Electrical & Electronics Engineering Student | Climate Innovation | Embedded Systems | AI & IoT"
)
doc.moveDown(0.2)
doc.fillColor(MUTED).font("Helvetica").fontSize(9).text(
  "Freetown, Sierra Leone  \u2022  +232 79 630 777  \u2022  samuel540wisesamura@gmail.com"
)
doc.fillColor(MUTED).text(
  "LinkedIn: linkedin.com/in/samuel-samura-606278292  \u2022  GitHub: github.com/SamuraWorks"
)

heading("Professional Summary")
body(
  "Electrical and Electronics Engineering student specializing in Computer and Communication Engineering with experience in embedded systems, IoT, AI-assisted solutions, and climate innovation. Experienced in developing real-world digital systems including emergency healthcare platforms, ticketing systems, and web-based applications. Passionate about building technology-driven solutions for practical challenges in Sierra Leone through engineering, data, and innovation."
)

heading("Education")
sub("BSc Electrical & Electronics Engineering (Computer & Communication Engineering Option)")
meta("Fourah Bay College — Sierra Leone  \u2022  Expected Graduation: 2027")
bullets([
  "Focus: Embedded Systems, Circuit Design, Computer & Communication Engineering, Engineering Mathematics",
  "Practical experience with Arduino systems, IoT applications, and climate-focused engineering projects",
  "Active involvement in innovation programs, hackathons, and applied engineering projects",
])
doc.moveDown(0.3)
sub("WASSCE — Kabala Christian Secondary School, Kabala, Sierra Leone (2021)")
meta("Science Stream: Mathematics, Physics, Chemistry, Biology, English Language")
doc.moveDown(0.3)
sub("BECE — Kabala Secondary School, Kabala, Sierra Leone (2018)")
meta("Core: Mathematics, Integrated Science, English, Social Studies")
doc.moveDown(0.3)
sub("NPSE — Nazareth House Apostolate Primary School, Kabala, Sierra Leone (2014)")

heading("Professional Experience")
sub("Administrative Intern — Sierra Electric Technologies, Freetown (2025 – Present)")
bullets([
  "Support internal operations including project documentation, reporting, and coordination across engineering and innovation teams",
  "Track deliverables across multiple climate and technology-based projects and maintain structured records",
  "Facilitate communication between project teams and leadership for timely execution and compliance with project goals",
])
doc.moveDown(0.3)
sub("Co-Founder & Project Lead — GreenShift Climate Innovation, Sierra Leone (2025 – Present)")
bullets([
  "Co-founded and lead a youth-driven initiative focused on climate solutions and sustainable development",
  "Coordinate activities across renewable energy, e-waste management, and community environmental education",
  "Lead collaboration with partners and stakeholders to implement community-level environmental solutions",
])
doc.moveDown(0.3)
sub("Administrative Support — Keystone One Properties, Sierra Leone (2026)")
bullets([
  "Provided administrative and operational support within a property management environment",
  "Organized records and documentation and supported day-to-day operations and client communication",
])
doc.moveDown(0.3)
sub("Community Volunteer — Anti-Corruption Commission Sierra Leone (2021)")
bullets(["Participated in community outreach focused on anti-corruption awareness and civic education"])
doc.moveDown(0.3)
sub("Community Health Volunteer — Christian Relief Services, AYFS Program (2018 – 2021)")
bullets([
  "Supported adolescent and youth-focused health outreach programs and awareness campaigns",
  "Contributed to data collection and field support for program delivery",
])

heading("Selected Projects")
sub("MedFind Salone — Emergency Hospital Finder (Flagship)")
bullets([
  "Offline-first PWA to locate nearby hospitals during medical emergencies in Sierra Leone",
  "GPS-based hospital discovery, service filtering, SOS one-tap mode, and dual-language support (English & Krio)",
])
doc.moveDown(0.3)
sub("CareerPilot Salone — AI Career Guidance Platform")
bullets(["AI-powered system generating personalized career pathways; Big 5 AI & Blockchain Hackathon finalist project"])
doc.moveDown(0.3)
sub("Smart Irrigation System — GreenShift Climate Innovation Bootcamp")
bullets(["IoT/embedded prototype using soil-moisture detection for automated, water-efficient irrigation"])
doc.moveDown(0.3)
sub("Digital Ticketing & QR Validation System — Keystone One Properties")
bullets(["Deployed event ticketing with QR verification to prevent duplicate entry and improve security"])
doc.moveDown(0.3)
sub("Skin by Sarah SL — E-Commerce Platform")
bullets(["Responsive storefront for a local skincare brand with clean UI and improved online visibility"])

heading("Skills")
body("Programming: Python, JavaScript, HTML5, CSS3")
body("Web: Responsive & e-commerce development, UI/UX layout, PWA concepts")
body("Embedded & IoT: Arduino prototyping, sensor-based systems, embedded fundamentals, IoT design")
body("AI & Data: AI-assisted workflow design, basic data analysis, AI-driven problem solving")
body("Tools: Git & GitHub, Microsoft Office, Figma, QR systems, offline web data")
body("Leadership: Project leadership, hackathon teams, community & youth coordination")
body("Languages: English (Fluent), Krio (Native)")

heading("Certifications (Selected)")
bullets([
  "Fortinet Certified Fundamentals in Cybersecurity — Fortinet Training Institute (2025–2027)",
  "Introduction to Cyber Security — The Open University / FutureLearn (2025, 99%)",
  "Introduction to Cybersecurity, Networking Basics, IoT & Digital Transformation — Cisco Networking Academy (2025)",
  "Intermediate Python for Data Analysis — Arizona State University / Baobab (2025)",
  "Fundamentals of Project Management — Arizona State University / Baobab (2025)",
  "Becoming a Climate Champion — UNITAR / UN Climate Change / Youth4Capacity (2025)",
])

heading("Hackathons & Competitions")
bullets([
  "Finalist — Big 5 AI & Blockchain Hackathon (2025), MoCTI Sierra Leone; presented CareerPilot Salone",
])

doc.end()
console.log("CV PDF generated")
