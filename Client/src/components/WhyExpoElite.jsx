import React, { useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'

const pillars = [
  {
    index: 'I',
    title: 'Curated Venues',
    subtitle: 'Architectural Masterpieces',
    description: 'We exclusively host within hand-picked, premium architectural marvels and heritage galleries that elevate the stature of your exhibitions.'
  },
  {
    index: 'II',
    title: 'Precision Management',
    subtitle: 'Frictionless Digital Ecosystem',
    description: 'From dynamic smart floor-plan configuration to premium ticketing flows, your entire logistics stack is absolute, seamless, and automated.'
  },
  {
    index: 'III',
    title: 'High-Value Network',
    subtitle: 'Elite Collector Demographics',
    description: 'Gain direct, unhindered access to verified high-net-worth attendees, sovereign collectors, and top-tier global corporate buyers.'
  },
  {
    index: 'IV',
    title: 'Immersive Systems',
    subtitle: 'Hybrid Curation Layers',
    description: 'Experience next-generation spatial presentation layouts integrated with physical-digital telemetry to beautifully map attendee engagement.'
  }
]

// --- 3D INTERACTIVE TILT CARD COMPONENT ---
const LuxuryCard = ({ pillar, idx }) => {
  const isEven = idx % 2 === 1
  const [isHovered, setIsHovered] = useState(false)

  // Motion values for capturing mouse positioning
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  // Map mouse positions into degrees of rotation for real 3D tilt effects
  const rotateX = useTransform(y, [-0.5, 0.5], [12, -12])
  const rotateY = useTransform(x, [-0.5, 0.5], [-12, 12])

  const handleMouseMove = (e) => {
    const el = e.currentTarget
    const rect = el.getBoundingClientRect()
    
    // Normalized mouse position relative to card boundaries (-0.5 to 0.5)
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5
    
    animate(x, relativeX, { duration: 0.15, ease: 'easeOut' })
    animate(y, relativeY, { duration: 0.15, ease: 'easeOut' })
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    animate(x, 0, { duration: 0.6, ease: [0.25, 1, 0.5, 1] })
    animate(y, 0, { duration: 0.6, ease: [0.25, 1, 0.5, 1] })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: idx * 0.18, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative bg-gradient-to-b from-white/60 to-white/20 backdrop-blur-xl border border-[#2c2416]/5 p-10 flex flex-col justify-between transition-all duration-700 hover:border-[#d4af37]/30 shadow-[0_20px_50px_rgba(44,36,22,0.02)] hover:shadow-[0_40px_80px_rgba(212,175,55,0.08)] overflow-hidden rounded-sm min-h-[380px] ${
        isEven ? 'md:translate-y-16' : ''
      }`}
    >
      {/* 3D Moving Highlight Shimmer */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none mix-blend-overlay bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(255,255,255,0.4)_0%,transparent_60%)]"
        style={{
          transform: 'translateZ(10px)'
        }}
      />

      {/* Background Micro-Luxury Particles */}
      {isHovered && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-[2px] h-[2px] bg-[#d4af37]/40 rounded-full"
              initial={{ x: Math.random() * 250, y: 350, opacity: 0 }}
              animate={{ y: -20, opacity: [0, 0.8, 0] }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.4,
                ease: 'linear'
              }}
            />
          ))}
        </div>
      )}

      {/* Foreground Interactive Content Grid wrapper with isolated perspective transform depth */}
      <div className="relative z-10 flex flex-col h-full justify-between" style={{ transform: 'translateZ(40px)' }}>
        <div>
          {/* Index Row */}
          <div className="flex justify-between items-baseline border-b border-[#2c2416]/10 pb-5 mb-8">
            <span className="font-serif text-2xl tracking-[0.15em] text-[#d4af37] drop-shadow-[0_2px_4px_rgba(0,0,0,0.01)]">
              {pillar.index}
            </span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#2c2416]/50 font-semibold">
              {pillar.subtitle}
            </span>
          </div>

          {/* Heading */}
          <h3 className="text-2xl font-serif text-[#2c2416] mb-4 tracking-wide group-hover:text-[#b8942a] transition-colors duration-500">
            {pillar.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-[#2c2416]/70 leading-relaxed font-light tracking-wide">
            {pillar.description}
          </p>
        </div>

        {/* Minimalist Tech Geometric Finish Accent */}
        <div className="mt-8 flex justify-between items-center">
          <div className="w-0 h-[1px] bg-[#d4af37]/30 group-hover:w-12 transition-all duration-700 ease-out" />
          <div className="w-2 h-2 border-r border-b border-[#2c2416]/20 transition-all duration-500 group-hover:border-[#d4af37] group-hover:rotate-90" />
        </div>
      </div>
    </motion.div>
  )
}

// --- MAIN EXPO ELITE SECTION ---
const WhyExpoElite = () => {
  return (
    <section className="py-36 bg-[#f7f3eb] relative overflow-hidden border-b border-[#2c2416]/10 text-[#2c2416] perspective-[1500px]">
      
      {/* 🔮 Background Abstract Luxury 3D Mesh Graphic (Top Right) */}
      <motion.div 
        animate={{ 
          y: [0, -15, 0],
          rotate: [12, 14, 12]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-5%] right-[-10%] w-[650px] h-[650px] bg-cover bg-no-repeat opacity-[0.05] pointer-events-none select-none mix-blend-multiply"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop')`
        }} 
      />

      {/* 🔮 Background Abstract Luxury Dynamic Balance Art Graphic (Bottom Left) */}
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [-45, -42, -45]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-15%] left-[-8%] w-[700px] h-[700px] bg-cover bg-no-repeat opacity-[0.04] pointer-events-none select-none mix-blend-multiply"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1576016770956-debb63d90029?q=80&w=1200&auto=format&fit=crop')`
        }} 
      />

      {/* Layered Multi-Atmospheric Volumetric Light Passes */}
      <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-[#d4af37]/5 rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#ffffff]/60 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-stretch">
          
          {/* Left Column: Fixed Luxury Editorial Sidebar Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-40 h-fit flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-[#d4af37] uppercase tracking-[0.4em] text-xs font-bold block mb-5">
                Institutional Superiority
              </span>
              <h2 className="text-4xl md:text-6xl font-serif text-[#2c2416] tracking-tight leading-[1.12] mb-8">
                Cultivating the <br />
                <span className="italic font-normal text-[#b8942a]">Pinnacle</span> of Curation
              </h2>
              
              <div className="relative w-28 h-[1px] bg-gradient-to-r from-[#d4af37] to-transparent mb-8" />
              
              <p className="text-sm md:text-base text-[#2c2416]/75 leading-relaxed font-light max-w-md tracking-wide">
                ExpoElite rejects the systemically ordinary. We have re-engineered the paradigm of elite global trade summits and high-art exhibitions, exchanging standard logistics loops for spatial precision architectural layouts and absolute digital governance.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Card Array */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8 lg:pt-20 lg:-mt-12">
            {pillars.map((pillar, idx) => (
              <LuxuryCard key={pillar.index} pillar={pillar} idx={idx} />
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default WhyExpoElite