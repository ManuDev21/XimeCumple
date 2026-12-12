import { motion, useTransform } from 'framer-motion'
import { Sparkles, Star } from 'lucide-react'

/** One cell of the cinematic film strip. */
export default function FilmFrame({
  memory,
  index,
  total,
  progress,
  amplitude,
  spacing,
  mobile,
  style,
}) {
  const phaseStep = (Math.PI * 2) / 3.4
  const wobble = index % 2 === 0 ? 1 : -1

  const x = useTransform(progress, (p) => {
    const phase = p * Math.PI * 2 * 1.15 + index * phaseStep
    return Math.sin(phase) * amplitude
  })
  const y = useTransform(progress, (p) => {
    const phase = p * Math.PI * 2 * 1.15 + index * phaseStep
    return Math.cos(phase * 0.75) * 30
  })
  const rotate = useTransform(progress, (p) => {
    const phase = p * Math.PI * 2 * 1.15 + index * phaseStep
    return Math.sin(phase + wobble * 0.5) * (mobile ? 3 : 5) + wobble * 1.5
  })
  const scale = useTransform(progress, (p) => {
    const phase = p * Math.PI * 2 * 1.15 + index * phaseStep
    return 1 - Math.abs(Math.cos(phase)) * 0.1
  })

  const hasSparkle = index % 4 === 1
  const featured = !!memory.featured

  return (
    <motion.div
      className="absolute left-1/2 top-0 z-0 will-change-transform"
      style={{ x, y, rotate, scale, ...style }}
    >
      <div className="flex -translate-x-1/2 items-stretch">
        {/* left sprocket holes */}
        <div className="film-perf w-2.5 rounded-l-md bg-[#1c0f18]/90 md:w-3" />
        {/* photo cell */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, y: 90, scale: 0.7, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-15% 0px' }}
            transition={{ type: 'spring', stiffness: 160, damping: 13, mass: 0.9 }}
            className="neon-frame rounded-2xl bg-gradient-to-br from-rose-500 via-fuchsia-400 to-champagne p-[3px]"
          >
            <div className="rounded-[13px] border border-champagne/25 bg-[#170c14]/95 p-2.5 md:p-3">
              {/* continuous gentle bounce/floating */}
              <motion.div
                animate={{ y: [0, -9, 0], rotate: [0, 1.2, 0] }}
                transition={{
                  duration: 3.6 + (index % 4) * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.15,
                }}
                className="relative overflow-hidden rounded-lg"
              >
                <img
                  src={memory.src}
                  alt={memory.phrase}
                  loading="lazy"
                  className={`${
                    featured
                      ? 'h-72 w-[min(78vw,340px)] md:h-[27rem] md:w-[33rem]'
                      : 'h-60 w-[min(74vw,320px)] md:h-80 md:w-[26rem]'
                  } ${memory.fit === 'contain' ? 'object-contain bg-[#0d060c]' : 'object-cover'}`}
                  style={{ filter: 'saturate(1.1) contrast(1.04)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </motion.div>
              <p className="mt-2 px-1 pb-0.5 text-center font-body text-[11px] font-medium italic leading-tight text-pearl/75 md:text-xs">
                {memory.description}
              </p>
            </div>
          </motion.div>

          {featured && (
            <motion.div
              className="absolute -left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-champagne/60 bg-[#170c14] shadow-[0_0_18px_rgba(232,200,138,0.6)] md:-left-6"
              animate={{ rotate: [0, 15, -10, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 2.4, repeat: Infinity }}
            >
              <Star className="h-5 w-5 fill-champagne text-champagne" />
            </motion.div>
          )}

          {hasSparkle && (
            <motion.div
              className="pointer-events-none absolute -right-3 -top-3"
              animate={{ rotate: [0, 30, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Sparkles className="h-6 w-6 text-champagne drop-shadow-[0_0_8px_rgba(232,200,138,0.9)]" />
            </motion.div>
          )}
        </div>
        {/* right sprocket holes */}
        <div className="film-perf w-2.5 rounded-r-md bg-[#1c0f18]/90 md:w-3" />
      </div>
      {/* index number, like film edge printing */}
      <p className="mt-1 text-center font-mono text-[9px] tracking-[0.3em] text-pearl/30">
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </p>
    </motion.div>
  )
}
