import React from 'react'
import { motion } from 'framer-motion'
import ExpoEliteNavbar from '../components/navbar.jsx'
import ExpoEliteHero from '../components/hero.jsx'
import HighArtExhibitionsPortal from '../components/CuratedExhibitions.jsx'
import Stats from '../components/Stats.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import WhyExpoElite from '../components/WhyExpoElite.jsx'
import Testimonials from '../components/Testimonials.jsx'
import SplitCTA from '../components/SplitCTA.jsx'
import ExpoEliteFooter from '../components/Footer.jsx'

const ExpoEliteLandingPage = () => {
    return (
        // Added scroll-behavior smooth and customized the main entrance frame logic
        <div className='relative bg-[#f5f0e8] min-h-screen overflow-hidden scroll-smooth select-none selection:bg-[#d4af37]/20 selection:text-[#2c2416]'>
            
            {/* Main Header Fixed/Sticky Wrapper */}
            <ExpoEliteNavbar />
            
            {/* Cinematic Hero Entrance Gate */}
            <div className='h-screen relative overflow-hidden'>
                <ExpoEliteHero />
            </div>

            {/* Structured Page Flow with orchestrated scroll timelines */}
            <main className="relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, ease: [0.25, 1, 0.5, 1] }}
                >
                    <HighArtExhibitionsPortal />
                </motion.div>

                {/* Individual Viewport Triggers make these snap into reality organically */}
                <Stats />
                <HowItWorks />
                <WhyExpoElite />
                <Testimonials />
                <SplitCTA />
            </main>

            <ExpoEliteFooter />
        </div>
    )
}

export default ExpoEliteLandingPage