import { Hero } from "@/components/Hero"
import { StatsBar } from "@/components/StatsBar"
import { CurrentlyBuilding } from "@/components/CurrentlyBuilding"
import { Vision } from "@/components/Vision"

export default function Page() {
  return (
    <>
      <Hero />
      <StatsBar />
      <CurrentlyBuilding />
      <Vision />
    </>
  )
}
