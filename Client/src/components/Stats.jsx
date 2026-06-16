import { useEffect, useRef, useState } from 'react'

/* ── Theme tokens (matching ExpoElite brand) ───────────────────────── */
const PARCHMENT   = '#f5f0e8'
const DARK        = '#2c2416'
const DARKER      = '#1a130a'
const GOLD        = '#c9a84c'
const GOLD_LIGHT  = '#e8c97a'
const MUTED       = '#9c8e78'
const DIVIDER     = 'rgba(156,142,120,0.25)'

/* ── Stats data — swap numbers when ready ──────────────────────────── */
const STATS = [
  { value: 500,  suffix: '+',  label: 'Exhibitions Hosted',   sub: 'across all categories'   },
  { value: 1200, suffix: '+',  label: 'Exhibitor Brands',     sub: 'from 24 countries'        },
  { value: 48,   suffix: 'K+', label: 'Visitors Annually',    sub: 'and growing every year'   },
  { value: 98,   suffix: '%',  label: 'Satisfaction Rate',    sub: 'from post-event surveys'  },
]

/* ── Count-up hook ─────────────────────────────────────────────────── */
function useCountUp(target, duration = 1800, started = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!started) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      // ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [started, target, duration])
  return count
}

/* ── Single stat cell ──────────────────────────────────────────────── */
function StatCell({ value, suffix, label, sub, index, started }) {
  const count = useCountUp(value, 1600 + index * 100, started)
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '3rem 2rem',
        position: 'relative',
        cursor: 'default',
        transition: 'background 0.4s ease',
        background: hovered ? 'rgba(201,168,76,0.04)' : 'transparent',
      }}
    >
      {/* Top accent line — animates in on hover */}
      <div style={{
        position: 'absolute',
        top: 0, left: '50%',
        transform: 'translateX(-50%)',
        height: '2px',
        width: hovered ? '60%' : '0%',
        background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
        transition: 'width 0.4s ease',
      }} />

      {/* Number */}
      <div style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(2.8rem, 5vw, 4rem)',
        fontWeight: 300,
        lineHeight: 1,
        letterSpacing: '-0.02em',
        color: hovered ? GOLD_LIGHT : PARCHMENT,
        transition: 'color 0.3s ease',
        display: 'flex',
        alignItems: 'baseline',
        gap: '0.1em',
      }}>
        <span>{count.toLocaleString()}</span>
        <span style={{
          fontSize: '55%',
          color: GOLD,
          fontWeight: 400,
          letterSpacing: '0',
        }}>
          {suffix}
        </span>
      </div>

      {/* Label */}
      <div style={{
        marginTop: '0.9rem',
        fontSize: '0.6rem',
        letterSpacing: '0.28em',
        textTransform: 'uppercase',
        color: MUTED,
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 600,
        textAlign: 'center',
      }}>
        {label}
      </div>

      {/* Sub label */}
      <div style={{
        marginTop: '0.35rem',
        fontSize: '0.72rem',
        color: 'rgba(156,142,120,0.6)',
        fontStyle: 'italic',
        fontFamily: "'Cormorant Garamond', serif",
        fontWeight: 300,
        textAlign: 'center',
        opacity: hovered ? 1 : 0.7,
        transition: 'opacity 0.3s',
      }}>
        {sub}
      </div>

      {/* Bottom dot */}
      <div style={{
        marginTop: '1.2rem',
        width: '4px', height: '4px',
        borderRadius: '50%',
        background: hovered ? GOLD : 'rgba(201,168,76,0.35)',
        transition: 'background 0.3s, transform 0.3s',
        transform: hovered ? 'scale(1.6)' : 'scale(1)',
      }} />
    </div>
  )
}

/* ── Main StatsBar component ───────────────────────────────────────── */
const StatsBar = () => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [entered, setEntered] = useState(false)

  // Intersection Observer — triggers count-up once in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          setTimeout(() => setEntered(true), 200)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&display=swap"
        rel="stylesheet"
      />

      <style>{`
        @keyframes statsSlideUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        @keyframes goldPulse {
          0%, 100% { opacity: 0.5; }
          50%       { opacity: 1;   }
        }
      `}</style>

      <section
        ref={ref}
        style={{
          background: DARKER,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle noise / grain texture overlay */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
          opacity: 0.4,
        }} />

        {/* Top border — gold shimmer line */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent 0%, ${GOLD} 30%, ${GOLD_LIGHT} 50%, ${GOLD} 70%, transparent 100%)`,
          animation: 'goldPulse 3s ease-in-out infinite',
        }} />

        {/* Bottom border */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: '1px',
          background: `linear-gradient(90deg, transparent 0%, rgba(201,168,76,0.4) 50%, transparent 100%)`,
        }} />

        {/* Section label */}
        <div style={{
          textAlign: 'center',
          paddingTop: '2.8rem',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(16px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
          }}>
            <div style={{ width: '32px', height: '0.5px', background: `rgba(201,168,76,0.5)` }} />
            <span style={{
              fontSize: '0.55rem',
              letterSpacing: '0.45em',
              textTransform: 'uppercase',
              color: GOLD,
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: 600,
            }}>
              By The Numbers
            </span>
            <div style={{ width: '32px', height: '0.5px', background: `rgba(201,168,76,0.5)` }} />
          </div>
        </div>

        {/* Stats grid */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem',
        }}>
          {STATS.map((stat, i) => (
            <div
              key={i}
              style={{
                flex: '1 1 200px',
                display: 'flex',
                opacity: visible ? 1 : 0,
                animation: visible ? `statsSlideUp 0.8s ease forwards ${i * 120}ms` : 'none',
                position: 'relative',
              }}
            >
              <StatCell {...stat} index={i} started={entered} />

              {/* Vertical divider between cells (not after last) */}
              {i < STATS.length - 1 && (
                <div style={{
                  position: 'absolute',
                  right: 0, top: '20%', bottom: '20%',
                  width: '0.5px',
                  background: DIVIDER,
                }} />
              )}
            </div>
          ))}
        </div>

        {/* Bottom ornament */}
        <div style={{
          textAlign: 'center',
          paddingBottom: '2rem',
          opacity: visible ? 1 : 0,
          transition: 'opacity 1.2s ease 0.6s',
        }}>
          <svg width="120" height="16" viewBox="0 0 120 16">
            <line x1="0" y1="8" x2="48" y2="8" stroke={DIVIDER} strokeWidth="0.5" />
            <polygon points="60,2 64,8 60,14 56,8" fill="none" stroke={GOLD} strokeWidth="0.8" opacity="0.5" />
            <line x1="72" y1="8" x2="120" y2="8" stroke={DIVIDER} strokeWidth="0.5" />
          </svg>
        </div>
      </section>
    </>
  )
}

export default StatsBar