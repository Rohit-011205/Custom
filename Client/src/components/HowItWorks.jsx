import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const visitorSteps = [
  {
    number: '01',
    title: 'Discover Curated Expos',
    description: 'Explore an exclusive catalog of world-class exhibitions, high-art galleries, and elite trade shows.'
  },
  {
    number: '02',
    title: 'Secure Your Pass',
    description: 'Obtain seamless, digital priority access passes with integrated luxury tier benefits.'
  },
  {
    number: '03',
    title: 'Experience Elite Art',
    description: 'Arrive via frictionless check-in, unlock VIP lounges, and immerse yourself.'
  }
]

const exhibitorSteps = [
  {
    number: '01',
    title: 'Select Premium Venue',
    description: 'Browse premier architectural venues and global exhibitions looking for elite talent.'
  },
  {
    number: '02',
    title: 'Customize Your Stall',
    description: 'Reserve prime square footage virtually, selecting customized layouts and configurations.'
  },
  {
    number: '03',
    title: 'Engage Global Collectors',
    description: 'Launch your presence, connect with high-net-worth attendees, and manage leads.'
  }
]

// --- ASYMMETRICAL COMPACT RIGHT-SIDE CANOPY ---
const RightSideTreeAndRopes = () => {
  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-visible">
      <svg 
        className="w-full h-full text-[#2c2416]/20" 
        viewBox="0 0 800 140" 
        preserveAspectRatio="none"
        fill="none" 
        stroke="currentColor"
      >
        <defs>
          <linearGradient id="canopyGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b59226" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#e5c158" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Dense heavy branch extending out from the right section edge over the cards */}
        <path 
          d="M850,20 C700,15 550,45 400,35 C250,25 120,60 -20,50" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
        />
        
        {/* Weeping flower accent branches */}
        <path d="M120,55 C150,75 180,70 200,90" strokeWidth="0.8" />
        <path d="M450,38 C420,60 380,55 350,80" strokeWidth="0.8" />
        <path d="M680,24 C640,45 610,50 580,75" strokeWidth="0.8" />

        {/* Golden Blossom Nodes */}
        <g stroke="#b59226" strokeWidth="0.75" fill="url(#canopyGold)">
          <circle cx="200" cy="90" r="4.5" />
          <circle cx="350" cy="80" r="5" />
          <circle cx="580" cy="75" r="4" />
          <circle cx="120" cy="55" r="5" />
        </g>

        {/* --- PERFECTLY ALIGNED ROPES DROPPING INTO THE THREE COLUMNS --- */}
        {/* Rope 01 (Column 1 Center ~130px) */}
        <g>
          <path d="M130,55 Q125,95 130,140" strokeWidth="1.2" className="text-[#2c2416]/35" />
          <circle cx="130" cy="138" r="2.5" fill="#2c2416" className="opacity-40" />
        </g>

        {/* Rope 02 (Column 2 Center ~400px) */}
        <g>
          <path d="M400,35 Q405,85 400,140" strokeWidth="1.2" className="text-[#2c2416]/35" />
          <circle cx="400" cy="138" r="2.5" fill="#2c2416" className="opacity-40" />
        </g>

        {/* Rope 03 (Column 3 Center ~670px) */}
        <g>
          <path d="M670,25 Q665,80 670,140" strokeWidth="1.2" className="text-[#2c2416]/35" />
          <circle cx="670" cy="138" r="2.5" fill="#2c2416" className="opacity-40" />
        </g>
      </svg>
    </div>
  )
}

const HangingStepCard = ({ step, index, activeTab }) => {
  return (
    <motion.div
      key={`${activeTab}-${step.number}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ 
        rotate: [0, -0.8, 0.6, -0.2, 0],
        y: 3
      }}
      className="group relative bg-[#faf7f2]/95 backdrop-blur-sm border border-[#2c2416]/5 p-7 rounded-xl shadow-[0_8px_30px_rgba(44,36,22,0.01)] transition-all duration-500 hover:bg-[#ffffff] hover:border-[#b59226]/30 hover:shadow-[0_20px_40px_rgba(44,36,22,0.04)] flex flex-col justify-between min-h-[240px] w-full cursor-pointer z-20"
    >
      <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border-2 border-[#2c2416]/30 bg-[#faf7f2] z-30 group-hover:border-[#b59226]" />

      <div>
        <div className="flex items-center justify-between mb-4">
          <span className="font-serif text-xl font-light text-[#b59226]/50 group-hover:text-[#b59226] transition-colors duration-500">
            {step.number}
          </span>
          <span className="text-[8px] font-mono tracking-[0.15em] text-[#2c2416]/30 bg-[#2c2416]/5 px-2 py-0.5 rounded-full uppercase">
            Phase 0{step.number}
          </span>
        </div>

        <h3 className="text-sm font-serif font-normal text-[#2c2416] mb-2 tracking-wide group-hover:text-[#b59226] transition-colors duration-400">
          {step.title}
        </h3>

        <p className="text-[11px] text-[#2c2416]/60 leading-relaxed font-light">
          {step.description}
        </p>
      </div>

      <div className="w-5 h-[1px] bg-[#2c2416]/10 group-hover:w-10 group-hover:bg-[#b59226]/50 transition-all duration-500 mt-4" />
    </motion.div>
  )
}

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState('visitor')
  const currentSteps = activeTab === 'visitor' ? visitorSteps : exhibitorSteps

  return (
    <section className="py-24 bg-[#f5f1e9] relative overflow-hidden text-[#2c2416] border-b border-[#2c2416]/10">
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8 items-start">
          
          {/* LEFT SIDE COLUMN: MASSIVE TEXT DISPLAY & CONTROLS */}
          <div className="w-full lg:w-1/4 lg:sticky lg:top-12 z-20">
            <span className="text-[#b59226] uppercase tracking-[0.4em] text-[10px] font-bold block mb-3">
              The Operational Flow
            </span>
            
            <h2 className="text-5xl md:text-6xl font-serif text-[#2c2416] tracking-tight font-light leading-[1.1] mb-8">
              How <br />
              ExpoElite <br />
              <span className="italic font-normal text-[#b59226]">Operates</span>
            </h2>

            <div className="w-12 h-[1px] bg-[#b59226]/40 mb-8" />

            {/* Micro Tab Pill Switcher Container */}
            <div className="inline-flex bg-[#faf7f2]/90 backdrop-blur-md p-1 rounded-full border border-[#2c2416]/5 shadow-sm">
              <button
                onClick={() => setActiveTab('visitor')}
                className={`px-5 py-2 rounded-full text-[10px] tracking-[0.15em] uppercase font-bold transition-all duration-500 relative ${
                  activeTab === 'visitor' ? 'text-white' : 'text-[#2c2416]/60 hover:text-[#2c2416]'
                }`}
              >
                <span className="relative z-10">Visitors</span>
                {activeTab === 'visitor' && (
                  <motion.div
                    layoutId="sideTabPill"
                    className="absolute inset-0 bg-[#2c2416] rounded-full"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
              </button>

              <button
                onClick={() => setActiveTab('exhibitor')}
                className={`px-5 py-2 rounded-full text-[10px] tracking-[0.15em] uppercase font-bold transition-all duration-500 relative ${
                  activeTab === 'exhibitor' ? 'text-white' : 'text-[#2c2416]/60 hover:text-[#2c2416]'
                }`}
              >
                <span className="relative z-10">Exhibitors</span>
                {activeTab === 'exhibitor' && (
                  <motion.div
                    layoutId="sideTabPill"
                    className="absolute inset-0 bg-[#2c2416] rounded-full"
                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                  />
                )}
              </button>
            </div>
          </div>

          {/* RIGHT SIDE COLUMN: THE SUSPENDED INSTALLATION GRID */}
          <div className="w-full lg:w-3/4 relative pt-36">
            
            {/* Tree branches perfectly aligning outside the grid block */}
            <RightSideTreeAndRopes />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-20">
              <AnimatePresence mode="wait">
                {currentSteps.map((step, index) => (
                  <HangingStepCard 
                    key={`${activeTab}-${step.number}`}
                    step={step}
                    index={index}
                    activeTab={activeTab}
                  />
                ))}
              </AnimatePresence>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}

export default HowItWorks