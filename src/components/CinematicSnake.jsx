import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import { Clapperboard, PartyPopper, ChevronDown, Flag } from 'lucide-react'
import FilmFrame from './FilmFrame'
import MemoryMessage from './MemoryMessage'
import BalloonField from './BalloonField'
import { memories, floatingMessages } from '../data/memories'

const SPACING_VH = 44
const TOP_OFFSET_VH = 18
const FEATURED_EXTRA_VH = 16

/**
 * Cinematic vertical snake: a film-strip ribbon weaving down a very tall
 * scroll section. Horizontal/vertical weave is driven by scroll progress
 * through motion values (zero React re-renders per frame).
 */
export default function CinematicSnake({ onFinish }) {
  const sectionRef = useRef(null)
  const [width, setWidth] = useState(1200)
  const [mobile, setMobile] = useState(false)
  const [showFinish, setShowFinish] = useState(false)
  const finishedRef = useRef(false)

  useEffect(() => {
    const update = () => {
      setWidth(window.innerWidth)
      setMobile(window.innerWidth < 640)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (v > 0.96 && !finishedRef.current) setShowFinish(true)
    if (v < 0.9) setShowFinish(false)
  })

  const handleFinish = () => {
    finishedRef.current = true
    onFinish?.()
  }

  // Interleave memories with message cards, computing cumulative offsets so
  // the featured frame gets extra breathing room and nothing hits the header.
  const { items, totalVh } = useMemo(() => {
    const arr = []
    let msgIdx = 0
    let acc = TOP_OFFSET_VH
    memories.forEach((m, i) => {
      arr.push({ type: 'memory', data: m, key: `m-${i}`, topVh: acc })
      acc += SPACING_VH + (m.featured ? FEATURED_EXTRA_VH : 0)
      if (i % 3 === 1 && msgIdx < floatingMessages.length) {
        arr.push({
          type: 'message',
          data: floatingMessages[msgIdx++ % floatingMessages.length],
          key: `msg-${i}`,
          topVh: acc,
        })
        acc += SPACING_VH
      }
    })
    return { items: arr, totalVh: acc }
  }, [])

  const amplitude = width * (mobile ? 0.1 : 0.23)

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${totalVh + 90}vh` }}>
      {/* backdrop washes */}
      <div className="pointer-events-none absolute inset-0 animated-gradient-bg opacity-60" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[30vh] w-[80vw] -translate-x-1/2 rounded-full bg-rose-400/15 blur-[100px]" />
      <BalloonField count={10} />

      {/* header */}
      <div className="absolute left-1/2 top-[4vh] z-20 -translate-x-1/2 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="glass mx-auto flex w-fit items-center gap-2 rounded-full px-5 py-2"
        >
          <Clapperboard className="h-4 w-4 text-champagne" />
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-pearl/90">
            Un viaje por tus recuerdos
          </span>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1 }}
          className="mt-3 max-w-md px-4 font-display text-xl font-semibold text-shimmer md:text-3xl"
        >
          Cada fotograma guarda un instante que vale oro
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-4 flex justify-center"
        >
          <ChevronDown className="h-6 w-6 animate-bounce text-champagne/80" />
        </motion.div>
      </div>

      {/* snake items — absolute positions along the tall section */}
      {items.map((item, i) => {
        const style = { marginTop: `${item.topVh}vh` }
        return item.type === 'memory' ? (
          <FilmFrame
            key={item.key}
            memory={item.data}
            index={i}
            total={items.length}
            progress={scrollYProgress}
            amplitude={amplitude}
            spacing={SPACING_VH}
            mobile={mobile}
            style={style}
          />
        ) : (
          <MemoryMessage
            key={item.key}
            text={item.data}
            index={i}
            progress={scrollYProgress}
            amplitude={amplitude}
            spacing={SPACING_VH}
            mobile={mobile}
            style={style}
          />
        )
      })}

      {/* end marker */}
      <div
        className="absolute left-1/2 top-0 z-20 flex -translate-x-1/2 flex-col items-center gap-3"
        style={{ marginTop: `${totalVh + 8}vh` }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass flex items-center gap-2 rounded-full px-6 py-3"
        >
          <PartyPopper className="h-5 w-5 text-champagne" />
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-pearl">
            Fin del recorrido
          </span>
        </motion.div>
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: showFinish ? 1 : 0, y: showFinish ? 0 : 16 }}
          transition={{ duration: 0.5 }}
          onClick={handleFinish}
          className="glass mt-2 flex cursor-pointer items-center gap-2 rounded-full px-7 py-3 text-sm font-bold uppercase tracking-[0.25em] text-champagne transition hover:bg-white/15"
          style={{ pointerEvents: showFinish ? 'auto' : 'none' }}
        >
          <Flag className="h-4 w-4" />
          Ir a modo fiesta
        </motion.button>
      </div>
    </section>
  )
}
