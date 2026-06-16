import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ElegantCTA = () => {
  const [activeTab, setActiveTab] = useState('attendees')

  const premiumTransition = { duration: 0.85, ease: [0.16, 1, 0.3, 1] }

  return (
    // The main section container background dynamic shift gives an instant visual indicator
    <section 
      className={`min-h-screen w-full py-32 px-6 relative overflow-hidden flex flex-col justify-center border-b border-[#2c2416]/10 transition-colors duration-1000 ${
        activeTab === 'attendees' ? 'bg-[#f6f2e9]' : 'bg-[#eadecc]'
      }`}
    >
      
      {/* Structural Editorial Grid lines */}
      <div className="absolute inset-0 grid grid-cols-12 pointer-events-none opacity-[0.03]">
        {[...Array(13)].map((_, i) => (
          <div key={i} className="h-full border-r border-[#2c2416]" />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* ================= LEFT CONTROLS & CONTENT ================= */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <span className="text-[#b59226] uppercase tracking-[0.4em] text-[11px] font-bold block mb-4">
            Exclusive Portal Entry
          </span>
          <h2 className="text-4xl md:text-6xl font-serif tracking-tight leading-[1.1] mb-10 text-[#2c2416]">
            Define Your <br />
            <span className="italic font-normal text-[#b59226]">Presence</span>
          </h2>

          {/* High-Contrast Interactive Segmented Switcher */}
          <div className="p-1.5 bg-[#2c2416]/5 border border-[#2c2416]/10 rounded-full mb-12 max-w-sm relative flex items-center">
            
            {/* Sliding Pill Graphic Underlay */}
            <motion.div 
              className="absolute top-1.5 bottom-1.5 left-1.5 bg-[#2c2416] rounded-full z-0"
              style={{ width: 'calc(50% - 6px)' }}
              animate={{ x: activeTab === 'attendees' ? '0%' : '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />

            <button
              onClick={() => setActiveTab('attendees')}
              className={`py-3 text-xs uppercase tracking-[0.25em] font-bold transition-colors duration-500 flex-1 text-center relative z-10 ${
                activeTab === 'attendees' ? 'text-[#f6f2e9]' : 'text-[#2c2416]/60'
              }`}
            >
              Connoisseurs
            </button>
            
            <button
              onClick={() => setActiveTab('exhibitors')}
              className={`py-3 text-xs uppercase tracking-[0.25em] font-bold transition-colors duration-500 flex-1 text-center relative z-10 ${
                activeTab === 'exhibitors' ? 'text-[#f6f2e9]' : 'text-[#2c2416]/60'
              }`}
            >
              Exhibitors
            </button>
          </div>

          {/* Dynamic Content Panels - Using Layout Transitions for High Impact */}
          <div className="min-h-[250px] relative">
            <AnimatePresence mode="wait">
              {activeTab === 'attendees' ? (
                <motion.div
                  key="attendees-panel"
                  initial={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-xs text-[#b59226]">01 / ARCHITECTURAL IMMERSION</span>
                    </div>
                    <h3 className="text-3xl font-serif text-[#2c2416] mb-4">Immerse in Global Artistry</h3>
                    <p className="text-sm text-[#2c2416]/75 leading-relaxed font-light tracking-wide mb-8">
                      Gain seamless biometric and premium digital entry to custom architectural pavilions, secure private structural viewing collections, and experience next-generation telemetry curation.
                    </p>
                  </div>
                  <div>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full md:w-auto px-10 py-5 bg-[#2c2416] text-[#fbf9f4] uppercase tracking-[0.25em] text-[11px] font-bold rounded-none shadow-lg hover:bg-[#15110b] transition-colors duration-300"
                    >
                      Explore Exhibitions
                    </motion.button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="exhibitors-panel"
                  initial={{ opacity: 0, x: -20, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, x: 20, filter: 'blur(4px)' }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                  className="absolute inset-0 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="font-mono text-xs text-[#b59226]">02 / MASTER NETWORK ENTRY</span>
                    </div>
                    <h3 className="text-3xl font-serif text-[#2c2416] mb-4">Showcase to the Global Elite</h3>
                    <p className="text-sm text-[#2c2416]/75 leading-relaxed font-light tracking-wide mb-8">
                      Deploy beautiful structural floor configurations, manage custom high-end premium ticketing mechanics, and safely unlock direct pathways to high-net-worth global sovereign wealth buyers.
                    </p>
                  </div>
                  <div>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full md:w-auto px-10 py-5 bg-gradient-to-r from-[#d4af37] to-[#b59226] text-[#0f0c08] uppercase tracking-[0.25em] text-[11px] font-bold rounded-none shadow-xl"
                    >
                      Reserve Premium Space
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ================= RIGHT ASYMMETRICAL LUXURY IMAGE SPREAD ================= */}
        {/* Images now respond intensely with sizing scale swaps and deep 3D stacking layers */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[580px] mt-12 lg:mt-0">
          
          {/* IMAGE LAYER 1: ATTENDEES SPREAD */}
          <motion.div
            className="absolute w-[85%] h-[500px] bg-cover bg-center shadow-[0_40px_90px_rgba(44,36,22,0.2)] border border-[#2c2416]/10 rounded-xs overflow-hidden"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?q=80&w=1200&auto=format&fit=crop')`,
              left: '0%'
            }}
            animate={{
              zIndex: activeTab === 'attendees' ? 40 : 10,
              scale: activeTab === 'attendees' ? 1.05 : 0.82,
              opacity: activeTab === 'attendees' ? 1 : 0.25,
              x: activeTab === 'attendees' ? 10 : -40,
              y: activeTab === 'attendees' ? 0 : 40,
              rotate: activeTab === 'attendees' ? -1 : 3,
              filter: activeTab === 'attendees' ? 'brightness(1) contrast(1)' : 'brightness(0.7) contrast(0.9) grayscale(50%)'
            }}
            transition={premiumTransition}
          >
            {/* Elegant Botanical Shadow Lineage */}
            <div 
              className="absolute inset-0 bg-contain bg-no-repeat opacity-[0.25] mix-blend-overlay rotate-12 scale-120 pointer-events-none"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c08]/50 via-transparent to-transparent" />
          </motion.div>

          {/* IMAGE LAYER 2: EXHIBITORS SPREAD */}
          <motion.div
            className="absolute w-[85%] h-[500px] bg-cover bg-center shadow-[0_40px_90px_rgba(44,36,22,0.2)] border border-[#2c2416]/10 rounded-xs overflow-hidden"
            style={{ 
              backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop')`,
              right: '0%'
            }}
            animate={{
              zIndex: activeTab === 'exhibitors' ? 40 : 10,
              scale: activeTab === 'exhibitors' ? 1.05 : 0.82,
              opacity: activeTab === 'exhibitors' ? 1 : 0.25,
              x: activeTab === 'exhibitors' ? -10 : 40,
              y: activeTab === 'exhibitors' ? 0 : -40,
              rotate: activeTab === 'exhibitors' ? 1 : -3,
              filter: activeTab === 'exhibitors' ? 'brightness(1) contrast(1)' : 'brightness(0.7) contrast(0.9) grayscale(50%)'
            }}
            transition={premiumTransition}
          >
            {/* Fine Luxury Branch Silhouette Layer */}
            <div 
              className="absolute inset-0 bg-contain bg-no-repeat opacity-[0.2] mix-blend-color-dodge -rotate-45 scale-110 pointer-events-none"
              style={{ backgroundImage: `url('https://images.unsplash.com/photo-1576016770956-debb63d90029?q=80&w=600&auto=format&fit=crop')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0c08]/40 via-transparent to-transparent" />
          </motion.div>

        </div>

      </div>

      {/* Decorative Running Footer Stamp */}
      <div className="absolute bottom-8 left-12 right-12 flex justify-between items-center text-[9px] uppercase tracking-[0.4em] text-[#2c2416]/30 font-mono pointer-events-none hidden md:flex">
        <span>EXPOELITE GLOBAL ARCHITECTURE SUMMIT</span>
        <span>MMLXXVI // DATA ARCHIVE INTERACTION</span>
      </div>

    </section>
  )
}

export default ElegantCTA