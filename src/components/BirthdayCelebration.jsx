import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Cake } from 'lucide-react'
import { celebrationMessages } from '../data/memories'

function Balloon({ left, color, delay, duration }) {
  return (
    <div
      className="balloon pointer-events-none absolute bottom-0"
      style={{ left: `${left}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      <svg width="54" height="86" viewBox="0 0 54 86">
        <path
          d="M27 4C14 4 4 14 4 26c0 13 12 24 23 24s23-11 23-24C50 14 40 4 27 4z"
          fill={color}
          opacity="0.9"
        />
        <path d="M27 50l-5 8h10l-5-8z" fill={color} opacity="0.7" />
        <path
          d="M27 58c4 6-4 10 0 16s-4 10 0 16"
          stroke={color}
          strokeWidth="1.4"
          fill="none"
          opacity="0.6"
        />
        <ellipse cx="18" cy="16" rx="5" ry="8" fill="#fff" opacity="0.35" />
      </svg>
    </div>
  )
}

function CakeScene() {
  return (
    <div className="relative mx-auto mt-10 h-56 w-64 md:h-64 md:w-80">
      {/* plate shadow */}
      <div className="absolute -bottom-3 left-1/2 h-5 w-56 -translate-x-1/2 rounded-[50%] bg-black/40 blur-md md:w-72" />
      {/* bottom tier */}
      <div className="absolute bottom-0 left-1/2 h-24 w-56 -translate-x-1/2 rounded-xl bg-gradient-to-b from-rose-400 to-rose-600 shadow-[0_10px_30px_rgba(244,63,94,0.4)] md:w-72">
        <div className="absolute inset-x-3 top-2 flex justify-between">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-16 w-2 rounded-full bg-white/25" />
          ))}
        </div>
        {/* drip icing */}
        <div className="absolute -top-3 left-0 right-0 h-5">
          <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M0 0h200v6c-10 8-15-4-25 4s-15-4-25 4-15-4-25 4-15-4-25 4-15-4-25 4-15-4-25 4-15-4-25 4-15-4-25 4V0z"
              fill="#fdf2f8"
            />
          </svg>
        </div>
      </div>
      {/* top tier */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-24 left-1/2 h-16 w-40 -translate-x-1/2 rounded-lg bg-gradient-to-b from-champagne to-champagne-dark shadow-[0_10px_25px_rgba(232,200,138,0.35)] md:bottom-28 md:w-48"
      >
        <div className="absolute -top-2.5 left-0 right-0 h-4">
          <svg viewBox="0 0 160 14" preserveAspectRatio="none" className="h-full w-full">
            <path
              d="M0 0h160v4c-8 7-12-3-20 3s-12-3-20 3-12-3-20 3-12-3-20 3-12-3-20 3-12-3-20 3-12-3-20 3-12-3-20 3V0z"
              fill="#fff8ec"
            />
          </svg>
        </div>
      </motion.div>
      {/* candles */}
      {[
        { left: '30%', color: '#f43f5e' },
        { left: '50%', color: '#e8c88a' },
        { left: '70%', color: '#c4b5fd' },
      ].map((c, i) => (
        <div key={i} className="absolute bottom-40 left-1/2 md:bottom-44" style={{ transform: `translateX(-50%) translateX(${(i - 1) * 56}px)` }}>
          <div className="relative mx-auto h-12 w-2.5 rounded-sm bg-gradient-to-b from-white to-rose-200">
            <motion.div
              className="absolute -top-4 left-1/2 h-4 w-3 -translate-x-1/2"
              animate={{ scaleY: [1, 1.4, 0.8, 1.2, 1], scaleX: [1, 0.8, 1.1, 0.9, 1] }}
              transition={{ duration: 0.8 + i * 0.13, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transformOrigin: 'bottom',
                background: `radial-gradient(ellipse at 50% 80%, #fff7cc 0%, ${c.color} 55%, transparent 75%)`,
                borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                filter: 'blur(0.4px)',
              }}
            />
            <div
              className="absolute -top-7 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full"
              style={{ background: c.color, opacity: 0.6, filter: 'blur(3px)' }}
            />
          </div>
        </div>
      ))}
      {/* sparkles around cake */}
      {[
        { top: '20%', left: '10%' },
        { top: '35%', left: '85%' },
        { top: '55%', left: '5%' },
        { top: '60%', left: '90%' },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full bg-champagne"
          style={{ ...p, boxShadow: '0 0 10px 3px rgba(232,200,138,0.7)' }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [0.6, 1.3, 0.6] }}
          transition={{ duration: 1.6 + i * 0.4, repeat: Infinity }}
        />
      ))}
    </div>
  )
}

export default function BirthdayCelebration({ onDone, audioError }) {
  const [msgIndex, setMsgIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setMsgIndex((i) => (i + 1) % celebrationMessages.length), 4200)
    return () => clearInterval(t)
  }, [])

  const balloons = [
    { left: 6, color: '#f43f5e', delay: 0, duration: 16 },
    { left: 18, color: '#e8c88a', delay: 3, duration: 19 },
    { left: 78, color: '#c4b5fd', delay: 1.5, duration: 17 },
    { left: 90, color: '#fb7185', delay: 5, duration: 20 },
    { left: 30, color: '#f5a8c0', delay: 7, duration: 18 },
    { left: 62, color: '#fdfbf7', delay: 2, duration: 21 },
  ]

  return (
    <motion.section
      className="animated-gradient-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* light beams */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-[-20%] h-[140%] w-24 bg-gradient-to-b from-white/10 to-transparent"
            style={{ left: `${8 + i * 16}%`, transform: 'rotate(18deg)' }}
            animate={{ opacity: [0.15, 0.5, 0.15] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity }}
          />
        ))}
      </div>

      {balloons.map((b, i) => (
        <Balloon key={i} {...b} />
      ))}

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10"
      >
        <CakeScene />
      </motion.div>

      <div className="relative z-10 mt-8 flex h-28 items-center justify-center md:h-32">
        <AnimatePresence mode="wait">
          <motion.h2
            key={msgIndex}
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display max-w-2xl text-3xl font-bold text-shimmer md:text-5xl"
          >
            {celebrationMessages[msgIndex]}
          </motion.h2>
        </AnimatePresence>
      </div>

      {audioError && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="glass relative z-10 mt-4 rounded-full px-5 py-2 text-sm text-rose-200"
        >
          {audioError}
        </motion.p>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 mt-10 flex flex-col items-center gap-3"
      >
        <div className="glass flex items-center gap-3 rounded-full px-6 py-3">
          <Cake className="h-5 w-5 text-champagne" />
          <span className="text-sm font-semibold tracking-wide text-pearl">Las Mañanitas</span>
          <span className="flex items-end gap-0.5" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="eq-bar w-1 rounded-full bg-gradient-to-t from-rose-400 to-champagne"
                style={{ height: `${10 + i * 4}px`, animationDelay: `${i * 0.18}s` }}
              />
            ))}
          </span>
        </div>
        <button
          onClick={onDone}
          className="cursor-pointer text-xs font-semibold uppercase tracking-[0.3em] text-pearl/60 underline-offset-4 transition hover:text-pearl hover:underline"
        >
          Continuar a los recuerdos
        </button>
      </motion.div>
    </motion.section>
  )
}
