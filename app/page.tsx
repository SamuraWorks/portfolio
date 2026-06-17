import { Nav } from "@/components/Nav"
import { Hero } from "@/components/Hero"
import { StatsBar } from "@/components/StatsBar"
import { About } from "@/components/About"
import { CurrentlyBuilding } from "@/components/CurrentlyBuilding"
import { Projects } from "@/components/Projects"
import { Skills } from "@/components/Skills"
import { Experience } from "@/components/Experience"
import { Certifications } from "@/components/Certifications"
import { Vision } from "@/components/Vision"
import { Contact } from "@/components/Contact"
import { Footer } from "@/components/Footer"
import { CustomCursor } from "@/components/custom-cursor"

export default function Page() {
  return (
    <>
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <StatsBar />
        <About />
        <CurrentlyBuilding />
        <Projects />
        <Skills />
        <Experience />
        <Certifications />
        <Vision />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
