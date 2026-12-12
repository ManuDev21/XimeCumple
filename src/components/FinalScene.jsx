import { motion } from 'framer-motion'
import { RotateCcw, Heart, Sparkles } from 'lucide-react'
import FloatingElements from './FloatingElements'
import BalloonField from './BalloonField'

export default function FinalScene({ onRestart }) {
  return (
    <motion.section
      className="animated-gradient-bg relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      {/* golden glow orbs */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-champagne/15 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-rose-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-lilac/20 blur-[120px]" />

      <FloatingElements count={26} />
      <BalloonField count={8} />

      {/* light rays */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-[-30%] h-[160%] w-16 bg-gradient-to-b from-champagne/20 to-transparent"
            style={{ left: `${4 + i * 12}%`, transform: 'rotate(15deg)' }}
            animate={{ opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: 4 + i * 0.6, repeat: Infinity }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.7, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative z-10 flex flex-col items-center"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 3.5, repeat: Infinity }}
          className="mb-6 flex h-16 w-16 items-center justify-center rounded-full glass"
        >
          <Heart className="h-7 w-7 fill-rose-400 text-rose-300" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display gold-text text-center text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl"
        >
          ¡FELIZ CUMPLEAÑOS,
          <br />
          XIMENA!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
          className="mt-8 max-w-2xl text-lg font-medium leading-relaxed text-pearl/90 md:text-xl"
        >
          Que este nuevo capítulo de tu vida esté lleno de felicidad, experiencias
          increíbles, sueños cumplidos y momentos que siempre quieras recordar.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="mt-4 font-display text-xl italic text-champagne md:text-2xl"
        >
          Con mucho cariño, disfruta muchísimo tu día.
        </motion.p>

        <motion.button
          onClick={onRestart}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group mt-12 flex cursor-pointer items-center gap-3 rounded-full border border-champagne/50 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.25em] text-champagne backdrop-blur transition hover:bg-white/10"
          style={{ animation: 'pulseGlow 3s ease-in-out infinite' }}
        >
          <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" />
          Volver a vivir la experiencia
          <Sparkles className="h-4 w-4" />
        </motion.button>
      </motion.div>
    </motion.section>
  )
}
