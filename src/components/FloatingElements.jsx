import { motion } from 'framer-motion'

const HEART_PATH =
  'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'

function Sparkle({ className = '', style = {} }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={`sparkle-dot ${className}`} style={style}>
      <path d="M12 0l2.4 7.2L22 9.6l-7.6 2.4L12 19.2l-2.4-7.2L2 9.6l7.6-2.4L12 0z" />
    </svg>
  )
}

/**
 * Ambient floating layer: sparkles, small hearts and soft orbs.
 * `variant` controls density/behavior.
 */
export default function FloatingElements({ count = 18, className = '' }) {
  const items = Array.from({ length: count }, (_, i) => {
    const r = (n) => {
      const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453
      return x - Math.floor(x)
    }
    const kind = i % 5
    return {
      id: i,
      left: r(1) * 100,
      top: r(2) * 100,
      size: 8 + r(3) * (kind === 1 ? 14 : 10),
      delay: r(4) * 6,
      duration: 5 + r(5) * 6,
      kind,
      color:
        kind === 0
          ? '#fda4af'
          : kind === 1
            ? '#e8c88a'
            : kind === 2
              ? '#c4b5fd'
              : kind === 3
                ? '#f9a8d4'
                : '#fdfbf7',
    }
  })

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {items.map((it) => (
        <motion.div
          key={it.id}
          className="absolute"
          style={{ left: `${it.left}%`, top: `${it.top}%` }}
          animate={{
            y: [0, -22, 0],
            x: [0, it.kind % 2 ? 10 : -10, 0],
            rotate: [0, it.kind % 2 ? 12 : -12, 0],
          }}
          transition={{
            duration: it.duration,
            delay: it.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {it.kind === 1 ? (
            <Sparkle style={{ width: it.size, height: it.size, color: it.color, opacity: 0.8 }} />
          ) : it.kind === 3 ? (
            <svg viewBox="0 0 24 24" style={{ width: it.size, height: it.size, color: it.color, opacity: 0.7 }}>
              <path fill="currentColor" d={HEART_PATH} />
            </svg>
          ) : (
            <div
              className="rounded-full"
              style={{
                width: it.size,
                height: it.size,
                background: `radial-gradient(circle, ${it.color} 0%, transparent 70%)`,
                filter: 'blur(1px)',
                opacity: 0.5,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  )
}
