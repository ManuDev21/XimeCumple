import { motion } from 'framer-motion'
import { PartyPopper, Flag, Film } from 'lucide-react'
import { memeGifs } from '../data/gifs'
import BalloonField from './BalloonField'

/**
 * "Modo fiesta": grid of animated meme GIFs (cats, dogs, birthday, cheers)
 * shown after the memory reel.
 */
export default function MemeReel({ onFinish }) {
  return (
    <section id="memes" className="animated-gradient-bg relative overflow-hidden px-5 py-24 md:px-10 md:py-32">
      {/* ambient glows */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-rose-500/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-champagne/20 blur-[110px]" />
      <BalloonField count={7} />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <div className="glass mx-auto mb-4 flex w-fit items-center gap-2 rounded-full px-5 py-2">
            <Film className="h-4 w-4 text-champagne" />
            <span className="text-xs font-bold uppercase tracking-[0.35em] text-pearl/90">
              Modo fiesta
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold text-shimmer md:text-5xl">
            Porque los recuerdos también se bailan
          </h2>
          <p className="mt-3 text-pearl/70">
            Un tour rápido por los memes que celebran contigo.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
          {memeGifs.map((gif, i) => (
            <motion.figure
              key={gif.src}
              initial={{ opacity: 0, y: 60, scale: 0.75 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{
                type: 'spring',
                stiffness: 180,
                damping: 15,
                delay: (i % 5) * 0.08,
              }}
              className="group"
            >
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, i % 2 ? 1.5 : -1.5, 0] }}
                transition={{
                  duration: 3 + (i % 4) * 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.2,
                }}
                className="rounded-md bg-gradient-to-br from-[#fdfbf7] via-[#f5e9d8] to-[#e8c88a] p-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-[1.04] group-hover:rotate-0"
              >
                <div className="relative overflow-hidden rounded-sm bg-black/30">
                  <img
                    src={gif.src}
                    alt={gif.label}
                    loading="lazy"
                    className="block aspect-square w-full object-cover"
                  />
                </div>
                <figcaption className="mt-1.5 px-1 pb-0.5 text-center font-body text-[10px] font-medium italic leading-tight text-[#6b4a3a] md:text-[11px]">
                  {gif.label}
                </figcaption>
              </motion.div>
            </motion.figure>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="mt-14 flex flex-col items-center gap-4"
        >
          <div className="glass flex items-center gap-2 rounded-full px-6 py-3">
            <PartyPopper className="h-5 w-5 text-champagne" />
            <span className="text-sm font-bold uppercase tracking-[0.3em] text-pearl">
              Y aún falta lo mejor...
            </span>
          </div>
          <button
            onClick={onFinish}
            className="group flex cursor-pointer items-center gap-3 rounded-full border border-champagne/50 bg-white/5 px-8 py-4 text-sm font-bold uppercase tracking-[0.25em] text-champagne backdrop-blur transition hover:bg-white/10"
          >
            <Flag className="h-4 w-4" />
            Ver mensaje final
          </button>
        </motion.div>
      </div>
    </section>
  )
}
