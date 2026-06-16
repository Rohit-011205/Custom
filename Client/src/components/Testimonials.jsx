import React, { useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

const reviews = [
  {
    role: 'Exhibitor',
    quote: 'ExpoElite completely transformed how we launch our seasonal collections. The dynamic stall customization and access to high-net-worth collectors filled our private auction registry within the first forty-eight hours.',
    author: 'Elena Rostova',
    designation: 'Director, Avant-Garde Fine Arts'
  },
  {
    role: 'Collector / Visitor',
    quote: 'The VIP entry flow is entirely frictionless. Navigating premier global exhibitions through a perfectly tailored digital layer feels less like using an app and more like possessing an exclusive master key to the art world.',
    author: 'Marcus Vance',
    designation: 'Sovereign Art Collector'
  },
  {
    role: 'Organizer',
    quote: 'Managing structural layouts across three separate pavilions used to be an operational nightmare. With ExpoElite, our floor plan configurations and smart ticketing telemetry are unified in pure, absolute precision.',
    author: 'Julian de Silva',
    designation: 'Chief Curator, Horizon Expo Group'
  },
  {
    role: 'Patron',
    quote: 'The collection curation matrices inside the private portal allowed our family office to seamlessly acquire institutional structural installations across time zones with pristine transactional transparency.',
    author: 'Baroness de Rothschild',
    designation: 'Lead Trustee, Heritage Fine Art Fund'
  },
  {
    role: 'Architect / Designer',
    quote: 'Renderings and space proportions mean everything to our pavilions. Being able to project absolute spatial dimensions digitally through telemetry metrics gave our elite buyers unshakeable scale confidence.',
    author: 'Tadao Kenzo',
    designation: 'Principal, Kenzo & Associates Structural Studio'
  },
  {
    role: 'VIP Delegate',
    quote: 'Attending preview galas usually brings massive logistical friction. The biometric execution and layout clarity provided here represents the absolute pinnacle of high-end event configuration.',
    author: 'Amara Okafor',
    designation: 'Director of Cultural Affairs, Pan-African Art Foundation'
  }
]

// --- FINE BOTANICAL LINE ART SVG BACKGROUND LAYER ---
const BotanicalSketch = ({ isHovered }) => (
  <motion.svg 
    className="absolute right-4 bottom-2 w-36 h-36 opacity-[0.04] pointer-events-none stroke-[#2c2416] fill-none"
    viewBox="0 0 100 100" 
    strokeWidth="0.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    animate={{ 
      rotate: isHovered ? 4 : 0,
      scale: isHovered ? 1.08 : 1,
      x: isHovered ? -5 : 0 
    }}
    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
  >
    {/* Elegant Minimalist Botanical Branch Contour */}
    <path d="M 10,90 Q 30,75 55,45 Q 70,25 85,10" />
    <path d="M 32,73 Q 22,60 15,62" />
    <path d="M 45,56 Q 60,50 68,58" />
    <path d="M 58,41 Q 48,28 40,32" />
    <path d="M 72,23 Q 85,25 90,15" />
    {/* Micro-Petal Nodes */}
    <circle cx="85" cy="10" r="1.5" className="fill-[#b59226]/20" />
    <circle cx="15" cy="62" r="1" />
    <circle cx="68" cy="58" r="1" />
    <circle cx="40" cy="32" r="1" />
    <circle cx="90" cy="15" r="1.2" className="fill-[#b59226]/20" />
  </motion.svg>
)

// --- ASYMMETRIC DESIGN ELEMENT WITH KINETIC HOVER PAUSE ---
const EditorialMarqueeCard = ({ item, idx, setGlobalPause }) => {
  const [isHovered, setIsHovered] = useState(false)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [3, -3])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-3, 3])

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5

    animate(mouseX, normalizedX, { duration: 0.2, ease: 'easeOut' })
    animate(mouseY, normalizedY, { duration: 0.2, ease: 'easeOut' })
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
    setGlobalPause(true) // Stops the marquee completely
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setGlobalPause(false) // Restarts the marquee engine
    animate(mouseX, 0, { duration: 0.8, ease: [0.16, 1, 0.3, 1] })
    animate(mouseY, 0, { duration: 0.8, ease: [0.16, 1, 0.3, 1] })
  }

  return (
    <div 
      className="relative perspective-[1500px] w-full mb-14 last:mb-0 group cursor-pointer"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{ 
          scale: isHovered ? 1.02 : 1,
          x: isHovered ? 6 : 0
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative pl-8 md:pl-12 py-6 flex flex-col justify-between min-h-[250px] transition-all duration-500"
      >
        {/* Organic Background Silhouette Accent */}
        <BotanicalSketch isHovered={isHovered} />

        {/* Minimalist Structural Vertical Line Marker */}
        <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-[#2c2416]/10 overflow-hidden">
          <motion.div 
            className="w-full h-full bg-[#b59226] origin-top"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </div>

        {/* Dynamic Entry ID Header */}
        <div style={{ transform: 'translateZ(15px)' }} className="flex items-baseline gap-4 mb-6 relative z-10">
          <span className="font-mono text-[10px] text-[#b59226] font-medium tracking-[0.2em]">
            [0{idx + 1}]
          </span>
          <span className="text-[9px] uppercase tracking-[0.3em] font-bold text-[#2c2416]/40">
            {item.role}
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-[#2c2416]/10 to-transparent" />
        </div>

        {/* Text Editorial Body Block */}
        <div style={{ transform: 'translateZ(35px)' }} className="relative z-10">
          <p className="font-serif text-lg text-[#2c2416]/90 leading-[1.7] font-light tracking-wide max-w-xl transition-colors duration-300 group-hover:text-[#2c2416]">
            {item.quote}
          </p>
        </div>

        {/* Metadata Identity Section */}
        <div 
          style={{ transform: 'translateZ(20px)' }}
          className="mt-8 flex items-end justify-between relative z-10"
        >
          <div>
            <h4 className="text-sm font-serif italic text-[#2c2416] group-hover:text-[#b59226] transition-colors duration-300">
              {item.author}
            </h4>
            <p className="text-[9px] text-[#2c2416]/40 font-bold mt-1 tracking-widest uppercase">
              {item.designation}
            </p>
          </div>

          {/* Precision Layout Focal Reticle */}
          <div className="relative w-5 h-5 hidden md:block opacity-10 group-hover:opacity-60 transition-opacity duration-500">
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-[#2c2416]" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#2c2416]" />
          </div>
        </div>

      </motion.div>
    </div>
  )
}

// --- MAIN WRAPPER COMPONENT ---
const Testimonials = () => {
  const [isPaused, setIsPaused] = useState(false)

  return (
    <section className="py-36 bg-[#fcfbfa] relative overflow-hidden text-[#2c2416] border-b border-[#2c2416]/10">
      
      {/* Background Studio Architectural Matrix */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.012] grid grid-cols-12 max-w-7xl mx-auto px-8">
        {[...Array(12)].map((_, i) => (
          <div key={i} className="h-full border-r border-[#2c2416]" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10 items-start">
        
        {/* LEFT BRAND ANCHOR STATION */}
        <div className="lg:col-span-5 lg:sticky lg:top-36 flex flex-col justify-center pt-4">
          <span className="text-[#b59226] uppercase tracking-[0.5em] text-xs font-bold block mb-4">
            Curation Resonance
          </span>
          <h2 className="text-4xl md:text-6xl font-serif text-[#2c2416] tracking-tight leading-[1.05] font-light mb-8">
            Voices of the <br />
            <span className="italic font-normal text-[#b59226]">Avant-Garde</span>
          </h2>
          <div className="w-12 h-[1px] bg-[#2c2416]/20 mb-8" />
          <p className="text-xs text-[#2c2416]/50 font-medium uppercase tracking-widest leading-relaxed max-w-xs">
            Reflections from our network of international exhibitors, collectors, and architectural group leaders.
          </p>
        </div>

        {/* RIGHT ENGINE COMPARTMENT */}
        <div className="lg:col-span-7 relative h-[680px] w-full overflow-hidden">
          
          {/* Subtle Ambient Vignette Lighting Scrims */}
          <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#fcfbfa] to-transparent z-20 pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#fcfbfa] to-transparent z-20 pointer-events-none" />

          <motion.div 
            className="flex flex-col"
            animate={{ y: isPaused ? undefined : [0, -1800] }} // Halts movement calculations cleanly on pause status
            transition={{
              ease: "linear",
              duration: 55,
              repeat: Infinity
            }}
          >
            {/* Run Pass A */}
            {reviews.map((item, idx) => (
              <EditorialMarqueeCard 
                key={`a-${item.author}`} 
                item={item} 
                idx={idx} 
                setGlobalPause={setIsPaused} 
              />
            ))}
            
            {/* Run Mirror Pass B for Infinite Cycle Stitching */}
            {reviews.map((item, idx) => (
              <EditorialMarqueeCard 
                key={`b-${item.author}`} 
                item={item} 
                idx={idx} 
                setGlobalPause={setIsPaused} 
              />
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}

export default Testimonials