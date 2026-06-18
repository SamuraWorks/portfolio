"use client"

export function BackgroundGlows() {
  return (
    <div className="ambient-glow pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {/* Hero Section Glow (Top Right) */}
      <div 
        className="animate-float-1 absolute -right-1/4 -top-[5%] h-[600px] w-[600px] rounded-full blur-[120px] opacity-[0.16] md:h-[900px] md:w-[900px] md:blur-[180px]"
        style={{
          background: "radial-gradient(circle, rgba(0, 210, 255, 0.4) 0%, rgba(0, 210, 255, 0) 70%)",
          willChange: "transform"
        }}
      />
      {/* About/Story Section Glow (Middle Left) */}
      <div 
        className="animate-float-2 absolute -left-1/4 top-[22%] h-[500px] w-[500px] rounded-full blur-[100px] opacity-[0.12] md:h-[800px] md:w-[800px] md:blur-[160px]"
        style={{
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(16, 185, 129, 0) 70%)",
          willChange: "transform"
        }}
      />
      {/* Projects Glow (Center Right) */}
      <div 
        className="animate-float-1 absolute -right-1/4 top-[48%] h-[600px] w-[600px] rounded-full blur-[120px] opacity-[0.1] md:h-[900px] md:w-[900px] md:blur-[180px]"
        style={{
          background: "radial-gradient(circle, rgba(0, 210, 255, 0.3) 0%, rgba(0, 210, 255, 0) 70%)",
          willChange: "transform"
        }}
      />
      {/* Experience/Skills Glow (Center Left) */}
      <div 
        className="animate-float-2 absolute -left-1/4 top-[68%] h-[500px] w-[500px] rounded-full blur-[100px] opacity-[0.09] md:h-[800px] md:w-[800px] md:blur-[160px]"
        style={{
          background: "radial-gradient(circle, rgba(16, 185, 129, 0.2) 0%, rgba(16, 185, 129, 0) 70%)",
          willChange: "transform"
        }}
      />
      {/* Contact Glow (Bottom Right) */}
      <div 
        className="animate-float-1 absolute -right-[15%] bottom-[2%] h-[550px] w-[550px] rounded-full blur-[110px] opacity-[0.15] md:h-[850px] md:w-[850px] md:blur-[170px]"
        style={{
          background: "radial-gradient(circle, rgba(0, 210, 255, 0.35) 0%, rgba(16, 185, 129, 0.1) 50%, rgba(0, 210, 255, 0) 70%)",
          willChange: "transform"
        }}
      />
    </div>
  )
}
