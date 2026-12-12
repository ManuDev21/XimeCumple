import { useMemo } from 'react'

const BALLOON_COLORS = ['#f43f5e', '#fb7185', '#e8c88a', '#c4b5fd', '#f5a8c0', '#fdfbf7']

function BalloonSvg({ color }) {
  return (
    <svg width="46" height="74" viewBox="0 0 54 86">
      <path
        d="M27 4C14 4 4 14 4 26c0 13 12 24 23 24s23-11 23-24C50 14 40 4 27 4z"
        fill={color}
        opacity="0.85"
      />
      <path d="M27 50l-5 8h10l-5-8z" fill={color} opacity="0.65" />
      <path
        d="M27 58c4 6-4 10 0 16s-4 10 0 16"
        stroke={color}
        strokeWidth="1.4"
        fill="none"
        opacity="0.55"
      />
      <ellipse cx="18" cy="16" rx="5" ry="8" fill="#fff" opacity="0.35" />
    </svg>
  )
}

/**
 * Ambient balloon layer that floats upward across the whole viewport.
 * Render once inside a scene; it stays fixed behind content.
 */
export default function BalloonField({ count = 9 }) {
  const balloons = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const r = (n) => {
          const x = Math.sin(i * 91.7 + n * 47.3) * 24634.6345
          return x - Math.floor(x)
        }
        return {
          id: i,
          left: 3 + r(1) * 94,
          size: 0.7 + r(2) * 0.7,
          duration: 14 + r(3) * 14,
          delay: -r(4) * 20, // negative delay so they're already distributed
          color: BALLOON_COLORS[i % BALLOON_COLORS.length],
          sway: r(5) > 0.5 ? 1 : -1,
        }
      }),
    [count]
  )

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      {balloons.map((b) => (
        <div
          key={b.id}
          className="balloon absolute bottom-0"
          style={{
            left: `${b.left}%`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
            transform: `scale(${b.size})`,
            opacity: 0.75,
          }}
        >
          {/* gentle horizontal sway wrapper */}
          <div
            style={{
              animation: `drift ${8 + (b.id % 4)}s ease-in-out infinite alternate`,
              marginLeft: `${b.sway * 18}px`,
            }}
          >
            <BalloonSvg color={b.color} />
          </div>
        </div>
      ))}
    </div>
  )
}
