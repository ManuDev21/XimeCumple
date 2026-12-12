import { motion, useTransform } from 'framer-motion'
import { Quote } from 'lucide-react'

export default function MemoryMessage({ text, index, progress, amplitude, spacing, mobile, style }) {
  const phaseStep = (Math.PI * 2) / 3.2
  const side = index % 2 === 0 ? -1 : 1

  const x = useTransform(progress, (p) => {
    const phase = p * Math.PI * 2 * 1.15 + index * phaseStep * 0.9
    return Math.sin(phase) * amplitude * 0.8 + side * amplitude * 0.3
  })
  const y = useTransform(progress, (p) => {
    const phase = p * Math.PI * 2 * 1.15 + index * phaseStep * 0.9
    return Math.cos(phase * 0.8) * 26
  })
  const rotate = useTransform(progress, (p) => {
    const phase = p * Math.PI * 2 * 1.15 + index * phaseStep * 0.9
    return Math.sin(phase + 0.6) * (mobile ? 2.5 : 4)
  })

  return (
    <motion.div
      className="absolute left-0 right-0 top-0 z-10 flex justify-center will-change-transform"
      style={{ x, y, rotate, ...style }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-20% 0px' }}
        transition={{ type: 'spring', stiffness: 170, damping: 14 }}
        className="glass relative w-[min(76vw,320px)] rounded-2xl px-6 py-5 text-center shadow-[0_18px_50px_rgba(0,0,0,0.45)] md:w-72"
      >
        <Quote className="mx-auto mb-2 h-5 w-5 text-champagne" />
        <p className="font-display text-base font-semibold italic leading-snug text-pearl md:text-lg">
          {text}
        </p>
        <div className="mx-auto mt-3 h-px w-16 bg-gradient-to-r from-transparent via-champagne to-transparent" />
      </motion.div>
    </motion.div>
  )
}
