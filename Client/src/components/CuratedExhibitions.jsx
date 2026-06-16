import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── EXTRAORDINARY LUXURY DATA ARCHITECTURE ──
const ELITE_EXHIBITIONS = [
  {
    id: "expo-1",
    title: "Metropolitan Art & Design Biennale",
    category: "Art & Design",
    venue: "Grand Pavilion, West Wing",
    date: "Oct 12-15, 2026",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    description: "The premier gathering for elite digital creators, luxury product designers, and legacy contemporary galleries.",
    longDescription: "Step into an architecturally immersive experience where spatial boundaries dissolve. The Metropolitan Art & Design Fair brings together the highest caliber of global artists and luxury craft houses for four days of elite networking and curated structural showcases.",
    timeline: [
      { hour: "10:00 AM", event: "Architectural Opening Assembly & Champagne Pour" },
      { hour: "02:30 PM", event: "Panel: Material Realism in Luxury Glassmorphism Design" },
      { hour: "07:00 PM", event: "Vanguard Private Vault Vernissage & Auction Gala" }
    ],
    exhibitors: [
      { logo: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=150&q=80", name: "Aetherial Studios", tier: "Platinum Anchor", space: "Stall A1", bio: "Creating ambient, spatial interfaces that bridge architecture and high-end digital art installations.", contact: "design@aetherial.luxury" },
      { logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=150&q=80", name: "Luxe Form Lab", tier: "Gold Exhibitor", space: "Stall B4", bio: "Minimalist Italian furniture designers utilizing sustainable rare earth metals and glassmorphism.", contact: "hello@luxeform.it" },
      { logo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=150&q=80", name: "Vanguard Atelier", tier: "Gold Exhibitor", space: "Stall A12", bio: "An avant-garde collective crafting limited-run premium physical sculptures and gallery fixtures.", contact: "curator@vanguard.fr" },
      { logo: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=150&q=80", name: "Monolith Crafts", tier: "Silver Status", space: "Stall C3", bio: "Focusing on raw brutalist textures, custom concrete framing layers, and heavy structural furniture sets.", contact: "info@monolith.crafts" }
    ]
  },
  {
    id: "expo-2",
    title: "Next-Gen Automation Summit",
    category: "Tech Innovation",
    venue: "Synergy Plaza, Hall 4",
    date: "Nov 02-05, 2026",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    description: "Architectural showcases highlighting systemic industrial controls, smart networks, and AI agents.",
    longDescription: "Unifying control theory, embedded hardware engineering, and modern smart networks under one grand physical blueprint. Witness cutting-edge industrial automation systems running real-time hardware-in-the-loop simulations.",
    timeline: [
      { hour: "09:00 AM", event: "Initialization Sequence & Live Embedded Network Boot" },
      { hour: "01:00 PM", event: "Keynote: Closed-Loop PID Array Logic Systems" },
      { hour: "04:30 PM", event: "Autonomous Systems Showcase & Agent Performance Metrics" }
    ],
    exhibitors: [
      { logo: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=150&q=80", name: "DOGESH Robotics", tier: "Platinum Anchor", space: "Stall Alpha-1", bio: "Specializing in embedded microcontrollers, high-speed PID motor loops, and edge AI execution layers.", contact: "systems@dogesh.io" },
      { logo: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=150&q=80", name: "Quantum Matrix", tier: "Gold Exhibitor", space: "Stall Beta-3", bio: "Next-generation spatial sensory processing nodes and low-latency industrial communication fabrics.", contact: "ops@quantummatrix.tech" },
      { logo: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=150&q=80", name: "Helix Systems", tier: "Silver Status", space: "Stall Gamma-8", bio: "Distributed firmware architectures and robust, high-availability data logging platforms for automated arrays.", contact: "dev@helix.sys" }
    ]
  },
  {
    id: "expo-3",
    title: "Sovereign Crypto & FinTech Gala",
    category: "Web3 Ecosystems",
    venue: "The Vertex Tower, Apex Suite",
    date: "Dec 18-20, 2026",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    description: "Curated networking exhibition mapping out real-time ledger frameworks and high-end digital portfolio indexes.",
    longDescription: "A high-security, ultra-premium gathering inside the sky-high Apex Suite. Explore real-time live data visualization arrays, cryptographic wallet modules, and secure decentralization architecture for institutions.",
    timeline: [
      { hour: "11:30 AM", event: "Liquidity Stream Synchronization & Institutional Onboarding" },
      { hour: "03:00 PM", event: "Symposium: Ephemeral Full-Stack Ledger Engineering" },
      { hour: "08:30 PM", event: "Apex Penthouse Nocturne Networking Mixer" }
    ],
    exhibitors: [
      { logo: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?auto=format&fit=crop&w=150&q=80", name: "CoinMap Analytics", tier: "Platinum Anchor", space: "Stall Suite 1", bio: "Real-time high-throughput full-stack portfolio monitoring panels and decentralized asset tracking.", contact: "alpha@coinmap.io" },
      { logo: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=150&q=80", name: "Apex Ledger Corp", tier: "Gold Exhibitor", space: "Stall Suite 5", bio: "Institution-focused ledger verification pipelines and hardware security architectures.", contact: "security@apexledger.com" },
      { logo: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=150&q=80", name: "Velvet Node Group", tier: "Silver Status", space: "Stall Lounge B", bio: "Private cryptographic ledger infrastructure catering exclusively to family offices and venture accounts.", contact: "access@velvetnode.com" }
    ]
  }
];

// Unified premium spring configuration for cinematic physical interaction
const spatialSpring = { type: "spring", stiffness: 100, damping: 18, mass: 1 };

export default function HighArtExhibitionsPortal() {
  const [selectedExpo, setSelectedExpo] = useState(null);
  const [focusedBrand, setFocusedBrand] = useState(null);
  const [filterState, setFilterState] = useState('All');

  const structuralTabs = ['All', 'Art & Design', 'Tech Innovation', 'Web3 Ecosystems'];

  const dynamicRenderList = filterState === 'All'
    ? ELITE_EXHIBITIONS
    : ELITE_EXHIBITIONS.filter(item => item.category === filterState);

  useEffect(() => {
    document.body.style.overflow = selectedExpo ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [selectedExpo]);

  return (
    <section className="py-32 md:py-44 px-6 md:px-16 lg:px-28 bg-[#f2e6d0] text-[#1c160f] relative overflow-hidden antialiased select-none">
      
      {/* ── AMBIENT INTERACTIVE LAYER BACKGROUND ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {/* Soft Golden Fluid Aura */}
        <motion.div 
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -60, 30, 0],
            scale: [1, 1.15, 0.95, 1]
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-gradient-to-br from-[#b59226]/10 to-transparent rounded-full filter blur-[100px]"
        />
        {/* Soft Olive Green Fluid Aura */}
        <motion.div 
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -50, 0],
            scale: [1, 0.9, 1.1, 1]
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-20 w-[700px] h-[700px] bg-gradient-to-tr from-[#7a8c5c]/10 to-transparent rounded-full filter blur-[120px]"
        />
        {/* Center Minimal Linear Track */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#2c2416_1px,transparent_1px),linear-gradient(to_bottom,#2c2416_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* LUXURY BRIDGED HEADER BRANDING */}
        <div className="mb-24 flex flex-col xl:flex-row xl:items-end justify-between gap-12 border-b border-[#2c2416]/10 pb-12">
          <div className="max-w-3xl">
            <span className="text-[10px] tracking-[0.45em] uppercase text-[#7a8c5c] font-bold block mb-4">
              [ THE ARCHITECTURAL PAVILION PORTAL ]
            </span>
            <h2 className="font-serif text-5xl md:text-7xl font-extralight tracking-tight leading-[1.02]">
              Curating Fine Spatial <br />
              <span className="italic font-light text-[#7a8c5c]">Exhibition Realities</span>
            </h2>
          </div>
          <p className="text-xs tracking-[0.15em] leading-relaxed text-[#2c2416]/60 max-w-[380px] uppercase font-light">
            Interact directly with the clipped perspective canvases to initiate the dynamic structural overlay sequence.
          </p>
        </div>

        {/* GEOMETRIC TAB NAVIGATION CHANNELS */}
        <div className="mb-20 flex flex-wrap gap-4 md:gap-10">
          {structuralTabs.map((tab) => {
            const isActive = filterState === tab;
            return (
              <button
                key={tab}
                onClick={() => setFilterState(tab)}
                className="relative px-5 py-2.5 text-[10px] tracking-[0.3em] uppercase font-bold transition-colors duration-300 rounded-full"
              >
                <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-[#f5f0e8]' : 'text-[#2c2416]/60 hover:text-[#2c2416]'}`}>
                  {tab}
                </span>
                {isActive && (
                  <motion.div 
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-[#2c2416] rounded-full shadow-md"
                    transition={{ type: "spring", stiffness: 140, damping: 18 }}
                  />
                )}
                {!isActive && (
                  <div className="absolute inset-0 bg-white/30 border border-[#2c2416]/10 rounded-full hover:bg-white/60 transition-colors" />
                )}
              </button>
            );
          })}
        </div>

        {/* ── HIGH PERSPECTIVE ASYMMETRICAL CARD CANVAS GRID ── */}
        <motion.div layout="position" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24 [perspective:1400px]">
          <AnimatePresence mode="popLayout">
            {dynamicRenderList.map((expo) => (
              <motion.article
                layoutId={`canvas-box-wrapper-${expo.id}`}
                key={expo.id}
                onClick={() => setSelectedExpo(expo)}
                className="group flex flex-col cursor-pointer bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl relative"
                style={{ transformStyle: 'preserve-3d' }}
                whileHover={{ rotateY: -6, rotateX: 5, z: 20, backgroundColor: "rgba(255, 255, 255, 0.45)" }}
                transition={spatialSpring}
              >
                {/* Asymmetric Polygonal clipped canvas element frame */}
                <motion.div 
                  layoutId={`canvas-image-frame-${expo.id}`}
                  className="relative w-full aspect-[4/5] bg-stone-900 shadow-[0_30px_60px_-20px_rgba(44,36,22,0.15)] group-hover:shadow-[0_45px_90px_-15px_rgba(44,36,22,0.3)] overflow-hidden mb-6 rounded-xl"
                  style={{ clipPath: 'polygon(0 0, 100% 4%, 100% 100%, 0 96%)' }}
                  transition={spatialSpring}
                >
                  <div className="absolute inset-0 bg-[#2c2416]/10 mix-blend-multiply z-10" />
                  <motion.img
                    src={expo.image}
                    alt={expo.title}
                    className="w-full h-full object-cover filter grayscale-[30%] group-hover:grayscale-0"
                    transition={spatialSpring}
                  />
                  
                  {/* Floating Micro Meta Tag */}
                  <div className="absolute bottom-8 left-6 z-20 bg-[#1c160f]/90 backdrop-blur-md px-4 py-1.5 border border-white/10 text-white text-[8px] tracking-[0.25em] uppercase font-bold">
                    // {expo.category}
                  </div>
                </motion.div>

                {/* Typography Block */}
                <div className="px-2 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase text-[#7a8c5c] font-extrabold mb-2">
                    <span>{expo.venue}</span>
                  </div>

                  <motion.h3 
                    layoutId={`canvas-title-text-${expo.id}`}
                    className="font-serif text-2xl font-light text-[#2c2416] tracking-tight mb-3 group-hover:text-[#7a8c5c] transition-colors duration-300"
                    transition={spatialSpring}
                  >
                    {expo.title}
                  </motion.h3>

                  <motion.p 
                    layoutId={`canvas-desc-text-${expo.id}`}
                    className="text-xs text-[#2c2416]/60 leading-relaxed font-light line-clamp-2"
                    transition={spatialSpring}
                  >
                    {expo.description}
                  </motion.p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── CORE LEVEL-1 & LEVEL-2 MODALS PIPELINE ── */}
      <AnimatePresence>
        {/* LEVEL 1: High End Split Screen Display Layout Canvas */}
        {selectedExpo && (
          <>
            {/* Soft Ambient Cinematic Silk Shading Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedExpo(null); setFocusedBrand(null); }}
              className="fixed inset-0 bg-[#1c160f]/40 backdrop-blur-2xl z-[1000]"
              transition={{ duration: 0.4 }}
            />

            <div className="fixed inset-0 flex items-center justify-center z-[1001] p-4 md:p-8 lg:p-12 pointer-events-none">
              <motion.div
                layoutId={`canvas-box-wrapper-${selectedExpo.id}`}
                className="bg-[#f5f0e8]/90 backdrop-blur-xl text-[#1c160f] w-full max-w-[1200px] h-fit max-h-[94vh] rounded-3xl overflow-hidden pointer-events-auto shadow-[0_60px_120px_rgba(0,0,0,0.35)] border border-white/50 grid grid-cols-1 lg:grid-cols-12"
                transition={spatialSpring}
              >
                
                {/* LEFT BLOCK: Media Profile Frame & Curated Scheduling Timeline */}
                <div className="lg:col-span-5 bg-[#ebe1cf]/60 p-8 md:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#2c2416]/10 overflow-y-auto scrollbar-none">
                  <div>
                    <motion.div 
                      layoutId={`canvas-image-frame-${selectedExpo.id}`}
                      className="w-full aspect-[16/11] relative bg-stone-400 overflow-hidden mb-6 shadow-md rounded-xl"
                      style={{ clipPath: 'polygon(0 0, 100% 3%, 100% 100%, 0 97%)' }}
                      transition={spatialSpring}
                    >
                      <img src={selectedExpo.image} alt={selectedExpo.title} className="w-full h-full object-cover" />
                    </motion.div>

                    <span className="text-[9px] tracking-[0.3em] uppercase text-[#7a8c5c] font-black block mb-2">✦ {selectedExpo.category}</span>
                    <motion.h3 layoutId={`canvas-title-text-${selectedExpo.id}`} className="font-serif text-3xl font-light tracking-tight mb-4 leading-tight" transition={spatialSpring}>{selectedExpo.title}</motion.h3>
                    <motion.p layoutId={`canvas-desc-text-${selectedExpo.id}`} className="text-xs text-[#1c160f]/70 leading-relaxed font-light mb-8" transition={spatialSpring}>{selectedExpo.longDescription || selectedExpo.description}</motion.p>

                    {/* TIMELINE */}
                    <div className="space-y-4 pt-4 border-t border-[#2c2416]/10">
                      <h4 className="text-[10px] tracking-[0.25em] font-bold uppercase text-[#1c160f]">RUNNING MASTER TIMELINE</h4>
                      <div className="relative border-l border-[#7a8c5c]/30 ml-2 pl-4 space-y-4">
                        {selectedExpo.timeline?.map((item, keyIdx) => (
                          <div key={keyIdx} className="relative">
                            <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-[#7a8c5c] border border-[#ebe1cf]" />
                            <span className="text-[9px] font-mono font-bold text-[#7a8c5c] block">{item.hour}</span>
                            <span className="text-xs font-light text-[#1c160f]/80">{item.event}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#2c2416]/10 text-[9px] tracking-widest text-[#1c160f]/50 uppercase font-mono space-y-1">
                    <div>VENUE MAP: {selectedExpo.venue}</div>
                    <div>TIMELINE CALENDAR: {selectedExpo.date}</div>
                  </div>
                </div>

                {/* RIGHT BLOCK: Partner Directory List */}
                <div className="lg:col-span-7 p-8 md:p-11 flex flex-col overflow-y-auto max-h-[400px] lg:max-h-[90vh] scrollbar-none">
                  <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#2c2416]/10">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.25em]">REGISTERED BRAND INDEX</h4>
                      <p className="text-[10px] text-[#1c160f]/50 uppercase tracking-wider mt-1">Select an active entity to fetch cryptographic bio data</p>
                    </div>
                    
                    <button 
                      onClick={() => { setSelectedExpo(null); setFocusedBrand(null); }}
                      className="bg-[#1c160f] text-[#f5f0e8] px-4 py-1.5 rounded-full text-[9px] font-bold tracking-[0.2em] uppercase hover:bg-[#7a8c5c] transition-all shadow-md transform hover:scale-105 duration-300"
                    >
                      CLOSE ×
                    </button>
                  </div>

                  <div className="space-y-4">
                    {selectedExpo.exhibitors.map((brand, idx) => (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05, ease: "easeOut" }}
                        key={idx}
                        onClick={() => setFocusedBrand(brand)}
                        className="bg-white/40 backdrop-blur-md border border-white/30 p-5 rounded-xl flex items-center justify-between cursor-pointer hover:border-[#7a8c5c] hover:bg-white/80 transition-all duration-300 group/row shadow-sm"
                      >
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-[#2c2416]/10 shrink-0 shadow-inner">
                            <img src={brand.logo} alt={brand.name} className="w-full h-full object-cover filter grayscale group-hover/row:grayscale-0 transition-all duration-500" />
                          </div>
                          <div>
                            <h5 className="text-sm font-semibold tracking-wide text-[#1c160f] group-hover/row:text-[#7a8c5c] transition-colors">{brand.name}</h5>
                            <span className="text-[9px] font-mono tracking-widest text-[#1c160f]/40 uppercase">{brand.space} // FIELD PLOT</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className={`text-[8px] tracking-[0.2em] uppercase px-3 py-1 rounded font-bold ${
                            brand.tier.includes('Platinum') ? 'bg-[#1c160f] text-white' : 'bg-[#7a8c5c]/10 text-[#7a8c5c] border border-[#7a8c5c]/20'
                          }`}>
                            {brand.tier}
                          </span>
                          <span className="text-[#7a8c5c] group-hover/row:translate-x-2 transition-transform text-xs font-bold">→</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </div>
          </>
        )}

        {/* LEVEL 2: Nested Luxury Deep Velvet Node Modal Container */}
        {focusedBrand && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFocusedBrand(null)}
              className="fixed inset-0 bg-[#1c160f]/70 backdrop-blur-md z-[2000]"
              transition={{ duration: 0.3 }}
            />

            <div className="fixed inset-0 flex items-center justify-center z-[2001] p-4 pointer-events-none">
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={spatialSpring}
                className="bg-[#17130e]/95 backdrop-blur-xl text-[#f5f0e8] w-full max-w-[450px] rounded-2xl p-8 shadow-[0_60px_100px_rgba(0,0,0,0.7)] pointer-events-auto border border-white/10 relative overflow-hidden"
              >
                <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#7a8c5c]/20 rounded-full blur-3xl pointer-events-none" />

                <button 
                  onClick={() => setFocusedBrand(null)}
                  className="absolute top-6 right-6 text-[#f5f0e8]/40 hover:text-white text-[9px] tracking-[0.3em] uppercase font-bold transition-colors"
                >
                  DISMISS VECTOR ×
                </button>

                <div className="flex items-center gap-5 mb-6 mt-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-white/10 border border-white/10 shrink-0 shadow-lg">
                    <img src={focusedBrand.logo} alt={focusedBrand.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <span className="text-[8px] tracking-[0.25em] bg-[#7a8c5c]/20 text-[#b5cca9] border border-[#7a8c5c]/30 px-2.5 py-0.5 rounded font-black uppercase inline-block">
                      {focusedBrand.tier}
                    </span>
                    <h4 className="font-serif text-2xl font-light text-white tracking-tight mt-1">{focusedBrand.name}</h4>
                  </div>
                </div>

                <div className="text-[9px] font-mono text-[#f5f0e8]/40 uppercase tracking-widest mb-4 border-b border-white/5 pb-3">
                  SECURE SPACE SIGNATURE: <span className="text-[#dfccae] font-bold">{focusedBrand.space}</span>
                </div>
                
                <p className="text-xs text-[#f5f0e8]/70 leading-relaxed mb-8 font-light bg-white/[0.02] p-5 rounded-xl border border-white/5 tracking-wide italic">
                  "{focusedBrand.bio}"
                </p>

                <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#f5f0e8]/30 uppercase tracking-[0.2em] text-[9px] font-bold">SECURE CHANNEL</span>
                    <span className="text-[#dfccae] font-mono select-all hover:underline cursor-pointer tracking-tight">{focusedBrand.contact}</span>
                  </div>
                  
                  <button className="mt-5 w-full bg-[#7a8c5c] text-white py-3.5 rounded-xl text-[9px] tracking-[0.3em] uppercase font-bold hover:bg-[#8da36b] transition-all duration-300 shadow-md">
                    RESERVE PRIVATE BOOTH MEETING
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}