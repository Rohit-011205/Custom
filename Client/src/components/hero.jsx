import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Import your exact assets from your folder structure
import vid1 from '../assets/vid1.mp4';
import vid2 from '../assets/vid2.mp4';
import vid3 from '../assets/vid3.mp4';

export default function ExpoEliteHero() {
  const targetRef = useRef(null);
  const videoRef = useRef(null);
  
  // Track array index for sequencing the 3 videos infinitely
  const videoPlaylist = [vid1, vid2, vid3];
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Core Scroll Parallax Tracking
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"]
  });

  // Editorial Parallax Calculations matching your luxury template variables
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const videoOpacity = useTransform(scrollYProgress, [0, 0.8], [0.45, 0.1]); // Muted backdrop balance
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140]); // Drifts naturally downwards/upwards on scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);
  const linesY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // Handle seamless infinite playlist rollover
  const handleVideoEnded = () => {
    setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videoPlaylist.length);
  };

  // Ensure video attempts play commands smoothly on state switch variations
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch((err) => console.log("Ambient autoplay buffered:", err));
    }
  }, [currentVideoIndex]);

  return (
    <section 
      ref={targetRef}
className="relative h-screen w-full bg-[#2c2416] overflow-hidden flex items-start pt-28 md:pt-32 px-6 md:px-[60px]"      id="home"
    >
      {/* ── SEAMLESS INFINITE PLAYLIST BACKDROP ── */}
      <motion.div 
        style={{ scale: videoScale, opacity: videoOpacity }}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      >
        {/* Luxury Vignette and Muted Color Correction Grading Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c2416] via-[#2c2416]/20 to-[#2c2416]/60 z-20" />
        <div className="absolute inset-0 bg-black/15 mix-blend-overlay z-20" />
        
        <AnimatePresence mode="wait">
          <motion.video
            key={currentVideoIndex}
            ref={videoRef}
            autoPlay
            muted
            playsInline
            onEnded={handleVideoEnded}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="w-full h-full object-cover mix-blend-luminosity filter contrast-[1.15] brightness-[0.75]"
            src={videoPlaylist[currentVideoIndex]}
          />
        </AnimatePresence>
      </motion.div>

      {/* ── STRUCTURAL LINE ARCHITECTURE (12 Structural Vertical Sub-divisions) ── */}
      <motion.div 
        style={{ y: linesY }}
        className="absolute inset-0 pointer-events-none z-20 flex justify-between px-6 md:px-[60px]"
      >
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "100%", opacity: 1 }}
            transition={{ 
              delay: i * 0.08, 
              duration: 2, 
              ease: [0.16, 1, 0.3, 1] 
            }}
            className="w-[1px] bg-gradient-to-b from-transparent via-[#c8b99a]/10 to-transparent"
          />
        ))}
      </motion.div>

      {/* ── EDITORIAL LANDING TEXT ── */}
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-30 max-w-[1400px] w-full"
      >
        {/* Top Minimal Tag */}
       
        
        {/* HTML Core Structural Heading Split-Reveal */}
        <h1 className="font-serif text-[clamp(56px,8vw,110px)] font-light text-[#f5f0e8] leading-[0.95] tracking-tight mb-9">
          <span className="block overflow-hidden relative">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.55, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Where Great
            </motion.span>
          </span>
          <span className="block overflow-hidden relative">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.7, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="block font-normal italic text-[#7a8c5c]"
            >
              Brands
            </motion.span>
          </span>
          <span className="block overflow-hidden relative">
            <motion.span 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.85, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Exhibit.
            </motion.span>
          </span>
        </h1>

        {/* Description Text */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="text-[13px] tracking-[0.05em] line-height-[1.8] text-[#f5f0e8]/60 max-w-[420px] mb-12"
        >
          The premier platform connecting exhibitors with world-class venues. Curated stalls, seamless booking, extraordinary presence.
        </motion.p>

        {/* Interactive Action Triggers */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-wrap gap-5 items-center"
        >
          <a 
            href="#exhibitions"
            className="relative overflow-hidden text-[11px] tracking-[0.2em] uppercase bg-[#f5f0e8] text-[#2c2416] px-11 py-[18px] font-medium transition-all group z-10"
          >
            <span className="absolute inset-0 bg-[#7a8c5c] scale-x-0 origin-left transition-transform duration-500 ease-out -z-10 group-hover:scale-x-100" />
            <span className="transition-colors duration-500 group-hover:text-[#f5f0e8]">Explore Exhibitions</span>
          </a>
          
          <a 
            href="#how" 
            className="text-[11px] tracking-[0.2em] uppercase text-[#f5f0e8]/70 hover:text-[#f5f0e8] px-11 py-[18px] border border-[#c8b99a]/40 hover:border-[#f5f0e8] transition-all duration-300"
          >
            How It Works
          </a>
        </motion.div>
      </motion.div>

      {/* ── AMBIENT SCROLL INDICATOR ── */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 right-[60px] z-30 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] tracking-[0.3em] uppercase text-[#c8b99a]/50 [writing-mode:vertical-rl]">Scroll</span>
        <motion.div 
          animate={{ scaleY: [1, 0.5, 1], opacity: [1, 0.4, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-[60px] bg-gradient-to-b from-[#c8b99a]/50 to-transparent origin-top"
        />
      </motion.div>
    </section>
  );
}