import { motion } from 'framer-motion'
import { Sparkles, Heart } from 'lucide-react'
import FloatingElements from './FloatingElements'
import BalloonField from './BalloonField'

export default function WelcomeScreen({ onStart }) {
  return (
    <motion.section
      className="animated-gradient-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* ambient glow orbs */}
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-rose-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-champagne/20 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-lilac/15 blur-[100px]" />

      <FloatingElements count={22} />
      <BalloonField count={6} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.9 }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6 flex h-20 w-20 items-center justify-center rounded-full glass"
        >
          <Heart className="h-9 w-9 fill-rose-400 text-rose-300" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mb-4 text-sm font-semibold uppercase tracking-[0.45em] text-rose-200/80 md:text-base"
        >
          Una sorpresa digital
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl font-bold leading-tight text-shimmer md:text-6xl lg:text-7xl"
        >
          Hoy es un día
          <br />
          muy especial...
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-6 max-w-xl text-lg font-medium text-pearl/90 md:text-xl"
        >
          Porque alguien increíble está cumpliendo años.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.5em] text-champagne">
            Un regalo de sus amigos
          </p>
          <p className="gold-text mt-2 font-display text-3xl font-extrabold tracking-wide md:text-5xl">
            XIMENA CORDERO MONTOYA
          </p>
          <p className="mt-3 text-sm italic text-pearl/70">
            Con cariño de Manuel, Joni, Edu, Lupe, Diego, Diego Alvaro
            <br className="hidden md:block" /> (el amor de su vida), Ana y Kei.
          </p>
          <p className="mt-1 text-xs italic text-pearl/50">
            Esta pequeña sorpresa fue creada especialmente para ti.
          </p>
        </motion.div>

        <motion.button
          onClick={onStart}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group relative mt-12 cursor-pointer overflow-hidden rounded-full bg-gradient-to-r from-rose-500 via-rose-400 to-champagne px-10 py-5 text-sm font-bold uppercase tracking-[0.25em] text-white shadow-2xl transition-transform md:px-14 md:text-base"
          style={{ animation: 'pulseGlow 2.6s ease-in-out infinite' }}
        >
          {/* shimmer sweep */}
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative flex items-center gap-3">
            <Sparkles className="h-5 w-5" />
            Comenzar mi sorpresa
            <Sparkles className="h-5 w-5" />
          </span>
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
          className="mt-6 text-xs text-pearl/50"
        >
          Usa audífonos para una mejor experiencia.
        </motion.p>
      </motion.div>
    </motion.section>
  )
}
