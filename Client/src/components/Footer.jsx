import React from 'react'
import { motion } from 'framer-motion'

const ExpoEliteFooter = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#110d08] text-[#f5f0e8]/80 py-20 relative overflow-hidden border-t border-[#d4af37]/10">
      
      {/* 🌸 Final Whispering Botanical Silhouette - Bottom Right Corner */}
      <div 
        className="absolute bottom-[-5%] right-[-2%] w-[350px] h-[350px] bg-contain bg-no-repeat opacity-[0.03] pointer-events-none select-none mix-blend-screen scale-100"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop')` 
        }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Grid Layer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#f5f0e8]/10">
          
          {/* Brand Philosophy Anchor */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-2xl text-[#f5f0e8] tracking-widest uppercase mb-4">
                EXPO<span className="text-[#d4af37]">ELITE</span>
              </h3>
              <p className="text-xs text-[#f5f0e8]/60 font-light max-w-sm leading-relaxed tracking-wide">
                The global benchmark for premium architectural space booking, immersive curation telemetry, and unified high-art exhibition logistics management.
              </p>
            </div>
          </div>

          {/* Nav Links Column I */}
          <div className="md:col-span-2 md:col-start-8">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-6">
              Portals
            </h4>
            <ul className="space-y-3 text-xs font-light tracking-wider">
              <li><a href="#exhibitions" className="hover:text-[#d4af37] transition-colors duration-300">Curated Expos</a></li>
              <li><a href="#visitor" className="hover:text-[#d4af37] transition-colors duration-300">Visitor Lounge</a></li>
              <li><a href="#exhibitor" className="hover:text-[#d4af37] transition-colors duration-300">Exhibitor Panel</a></li>
            </ul>
          </div>

          {/* Nav Links Column II */}
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-6">
              Institution
            </h4>
            <ul className="space-y-3 text-xs font-light tracking-wider">
              <li><a href="#about" className="hover:text-[#d4af37] transition-colors duration-300">Our Curation</a></li>
              <li><a href="#venues" className="hover:text-[#d4af37] transition-colors duration-300">Elite Venues</a></li>
              <li><a href="#contact" className="hover:text-[#d4af37] transition-colors duration-300">Private Concierge</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Metadata Bar */}
        <div className="pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Copyright Statement */}
          <p className="text-[11px] font-light tracking-widest text-[#f5f0e8]/40 text-center sm:text-left">
            © {currentYear} EXPOELITE INSTITUTION. ALL RIGHTS RESERVED.
          </p>

          {/* Tiny Geometric Center Divider Line */}
          <div className="hidden sm:block flex-grow mx-8 h-[1px] bg-gradient-to-r from-transparent via-[#f5f0e8]/10 to-transparent" />

          {/* Social Signatures */}
          <div className="flex space-x-8 text-[11px] uppercase tracking-[0.25em] font-medium text-[#f5f0e8]/50">
            <a href="#instagram" className="hover:text-[#d4af37] transition-colors duration-300">Instagram</a>
            <a href="#linkedin" className="hover:text-[#d4af37] transition-colors duration-300">LinkedIn</a>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default ExpoEliteFooter