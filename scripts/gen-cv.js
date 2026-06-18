const PDFDocument = require("pdfkit")
const fs = require("fs")

const doc = new PDFDocument({ 
  size: "A4", 
  margins: { top: 40, bottom: 40, left: 40, right: 40 },
  bufferPages: true
})

doc.pipe(fs.createWriteStream("public/samuel-samura-cv.pdf"))

const INK = "#1a1a1a"
const ACCENT = "#0284c7"
const MUTED = "#4b5563"

function heading(t) {
  doc.moveDown(0.5)
  doc.fillColor(ACCENT).font("Helvetica-Bold").fontSize(11).text(t.toUpperCase())
  const y = doc.y + 2
  doc.moveTo(40, y).lineTo(555, y).strokeColor(ACCENT).lineWidth(0.8).stroke()
  doc.moveDown(0.3)
}

function sub(t) {
  doc.fillColor(INK).font("Helvetica-Bold").fontSize(9.5).text(t)
}

function meta(t) {
  doc.fillColor(MUTED).font("Helvetica-Oblique").fontSize(8.5).text(t)
}

function body(t) {
  doc.fillColor(INK).font("Helvetica").fontSize(8.5).text(t, { lineGap: 1.2 })
}

function bullets(arr) {
  doc.fillColor(INK).font("Helvetica").fontSize(8.5)
  arr.forEach((b) => doc.text("\u2022  " + b, { indent: 8, lineGap: 1.2 }))
}

// HEADER
doc.fillColor(INK).font("Helvetica-Bold").fontSize(18).text("SAMUEL SAMURA")
doc.fillColor(ACCENT).font("Helvetica-Bold").fontSize(9.5).text(
  "Electrical & Electronics Engineering Student | Climate Innovation | Embedded Systems | AI & IoT"
)
doc.moveDown(0.1)
doc.fillColor(MUTED).font("Helvetica").fontSize(8.5).text(
  "Freetown, Sierra Leone  |  +232 79 630 777  |  samuel540wisesamura@gmail.com"
)
doc.fillColor(MUTED).text(
  "LinkedIn: linkedin.com/in/samuel-samura-606278292  |  GitHub: github.com/SamuraWorks"
)

// PROFESSIONAL SUMMARY
heading("Professional Summary")
body(
  "Electrical and Electronics Engineering student specializing in Computer and Communication Engineering with experience in embedded systems, IoT, AI-assisted solutions, and climate innovation. Experienced in developing real-world digital systems including emergency healthcare platforms, ticketing systems, and web-based applications. Passionate about building technology-driven solutions for practical challenges in Sierra Leone through engineering, data, and innovation."
)

// EDUCATION
heading("Education")

sub("Bachelor of Science in Electrical & Electronics Engineering (Computer & Communication Option)")
meta("Fourah Bay College, University of Sierra Leone  |  Expected Graduation: 2027")
bullets([
  "Focus Areas: Embedded Systems, Circuit Design, Computer & Communication Engineering, Engineering Mathematics",
  "Practical Experience: Arduino systems, IoT applications, and climate-focused engineering projects",
  "Active involvement in innovation programs, hackathons, and applied engineering projects"
])

doc.moveDown(0.25)
sub("Senior Secondary Education — West African Senior School Certificate Examination (WASSCE)")
meta("Kabala Christian Secondary School — Kabala, Sierra Leone  |  Completed: 2021")
bullets([
  "Science Stream: Mathematics, Physics, Chemistry, Biology, English Language",
  "Built strong foundation in analytical thinking and scientific problem-solving"
])

doc.moveDown(0.25)
sub("Junior Secondary Education — Basic Education Certificate Examination (BECE)")
meta("Kabala Secondary School — Kabala, Sierra Leone  |  Completed: 2018")
bullets([
  "Core focus: Mathematics, Integrated Science, English, Social Studies",
  "Developed early interest in engineering and technical problem-solving"
])

doc.moveDown(0.25)
sub("Primary Education — National Primary School Examination (NPSE)")
meta("Nazareth House Apostolate Primary School — Kabala, Sierra Leone  |  Completed: 2014")

// PROFESSIONAL EXPERIENCE
heading("Professional Experience")

sub("Administrative Intern — Sierra Electric Technologies, Freetown, Sierra Leone")
meta("2025 – Present")
bullets([
  "Support internal operations including project documentation, reporting, and coordination across engineering and innovation teams",
  "Assist in organizing and tracking deliverables across multiple climate and technology-based projects",
  "Maintain structured records for active project workflows and support administrative system development",
  "Facilitate communication between project teams and leadership to ensure timely execution and compliance"
])

doc.moveDown(0.25)
sub("Co-Founder & Project Lead — GreenShift Climate Innovation, Sierra Leone")
meta("2025 – Present")
bullets([
  "Co-founded and currently lead GreenShift Climate Innovation, a youth-driven initiative focused on climate solutions and sustainable development",
  "Coordinate program activities across renewable energy, e-waste management, and community environmental education tracks",
  "Oversee participant engagement, project planning, and execution of innovation-based climate initiatives",
  "Lead collaboration with partners and stakeholders to implement community-level environmental solutions"
])

doc.moveDown(0.25)
sub("Administrative Support — Keystone One Properties, Sierra Leone")
meta("2026")
bullets([
  "Provided administrative and operational support within a property management environment",
  "Assisted in organizing records, documentation, and office coordination tasks",
  "Supported day-to-day operations and communication between staff and clients"
])

doc.moveDown(0.25)
sub("Community Volunteer — Anti-Corruption Commission Sierra Leone")
meta("2021")
bullets([
  "Participated in community outreach activities focused on anti-corruption awareness and civic education",
  "Engaged with local communities to promote transparency and responsible citizenship"
])

doc.moveDown(0.25)
sub("Community Health Volunteer — Christian Relief Services (AYFS Program)")
meta("2018 – 2021")
bullets([
  "Supported adolescent and youth-focused health outreach programs",
  "Assisted in community engagement and awareness campaigns on youth health services",
  "Contributed to data collection and field support for program delivery"
])

// FORCE PAGE BREAK FOR PAGE 2
doc.addPage()

// PROJECTS
heading("Projects")

sub("MedFind Salone — Emergency Hospital Finder (Flagship Project)")
body("Developed an offline-first progressive web application designed to help users locate nearby hospitals quickly during medical emergencies in Sierra Leone. Implemented GPS-based hospital discovery, service filtering (maternity, surgery, oxygen, emergency), SOS emergency mode, offline functionality, and dual-language (English and Krio) support. (Stage: Hackathon prototype / functional web app)")

doc.moveDown(0.25)
sub("CareerPilot Salone — AI Career Guidance Platform")
body("Designed an AI-powered career guidance system to help students make informed academic/career decisions. Developed prototype for generating personalized career pathways and recommendations based on skills and interests to address the lack of career counseling tools in Sierra Leone. (Stage: Hackathon Finalist Build)")

doc.moveDown(0.25)
sub("Smart Irrigation System — GreenShift Climate Innovation Bootcamp")
body("Developed a smart irrigation system prototype concept to improve agricultural water efficiency. Applied IoT and soil moisture detection logic for automated irrigation decision-making. (Stage: Bootcamp prototype)")

doc.moveDown(0.25)
sub("Digital Ticketing & QR Validation System")
body("Developed and supported a digital ticketing system for Keystone One Properties to track ticket sales and validate event entry using QR code scanning, preventing duplicates and improving operational security. (Stage: Deployed event system)")

doc.moveDown(0.25)
sub("Skin by Sarah SL — E-Commerce Platform")
body("Built responsive e-commerce storefront for a local skincare brand to improve online visibility and product access. Designed product listing pages and structure, digitizing small business operations. (Stage: Completed client site)")

doc.moveDown(0.25)
sub("Sierra Electric Technologies — Internal Management System")
body("Contributed to operational systems supporting project documentation, coordination, and workflow tracking across engineering and climate innovation projects. (Stage: Internal operational system)")

doc.moveDown(0.25)
sub("Deeper Life Youth Kabala — Fund Management Support System")
body("Assisted in organizing and tracking youth fund records and contributions in an administrative system to support transparency and accountability. (Stage: Administrative system)")

doc.moveDown(0.25)
sub("Keystone Raffle Draw Coordination System")
body("Supported organization, logistics, and execution of structured raffle draw systems during live events, ensuring accurate recording of entries and results. (Stage: Event coordination system)")

// SKILLS
heading("Skills")
bullets([
  "Technical Skills: Python, JavaScript, HTML5/CSS3, Responsive Web Dev, E-Commerce, UI/UX, PWA concepts",
  "Embedded & IoT: Arduino prototyping, sensor integration (soil moisture, etc.), embedded systems, IoT design",
  "AI & Data: AI-assisted workflow design, basic data analysis, problem-solving using AI tools",
  "Engineering & Systems: Real-world system design, process mapping, problem decomposition",
  "Tools & Platforms: Git & GitHub, Microsoft Office, Figma, QR workflows, LocalStorage, offline data",
  "Leadership: Project leadership, team coordination, hackathons, community & youth engagement",
  "Languages: English (Fluent), Krio (Native)"
])

// CERTIFICATIONS
heading("Certifications (Categorized)")
body("Cybersecurity & Networking: Fortinet Certified Fundamentals (Oct 2025-Oct 2027); Introduction to Cyber Security (The Open University/FutureLearn, Oct 2025, 99% score, NCSC accredited); Cisco Academy: Introduction to Cybersecurity, Networking Basics, Introduction to IoT & Digital Transformation, Network Technician Career Path Exam (Oct 2025)")
doc.moveDown(0.15)
body("Programming & Data Analytics: ASU/Baobab: Intermediate Python for Data Analysis (Sep 2025, 40 hours); Saylor Academy: Introduction to Programming I (Sep 2025), Computer Communications & Networks (Sep 2025, 38 hours, 75% grade); Tata Group/Forage: GenAI Powered Data Analytics (Nov 2025)")
doc.moveDown(0.15)
body("Project Management & Leadership: ASU/Baobab: Fundamentals of Project Management (Sep 2025, 24 hours); Tata Group/Forage: ESG Job Simulation (Nov 2025); Mastercard Foundation/Baobab: Resilience in Transformative Leadership (Sep 2025)")
doc.moveDown(0.15)
body("Climate, Environment & Sustainability: UNITAR/WMO/GFCS: Integrating Climate Risk into NAPs (Sep 2025); UNITAR/UNCC: Becoming a Climate Champion (Sep 2025); UNECE: Monitoring Air Pollution Effects (Sep 2025); UNITAR/SCYCLE: How to Prevent E-Waste? (Sep 2025); IMO/GreenVoyage2050: Energy Saving at Sea (Sep 2025)")
doc.moveDown(0.15)
body("Additional: VOW Worship Ministry: Three Days Worship Conference (Makeni, Dec 2021)")

// HACKATHONS & COMPETITIONS
heading("Hackathons & Competitions")
sub("Finalist — Big 5 AI & Blockchain Hackathon (2025)")
meta("Ministry of Communication, Technology and Innovation (MoCTI), Sierra Leone")
bullets([
  "Selected as one of the national finalists in a competitive challenge focused on AI and blockchain solutions",
  "Developed and presented CareerPilot Salone; participated in evaluation and pitching under national-level judging"
])

// Add page numbers at bottom of each page
const pages = doc.bufferedPageRange()
for (let i = 0; i < pages.count; i++) {
  doc.switchToPage(i)
  doc.fillColor(MUTED).font("Helvetica").fontSize(7.5)
  doc.text(
    `Page ${i + 1} of ${pages.count}  |  Samuel Samura — Resume`,
    40,
    doc.page.height - 30,
    { align: "center", width: doc.page.width - 80 }
  )
}

doc.end()
console.log("CV PDF generated successfully")
