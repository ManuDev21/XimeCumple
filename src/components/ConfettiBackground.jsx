import { useEffect, useRef } from 'react'

/**
 * Full-screen canvas confetti layer. Control via the returned api object
 * passed through `controlRef` or rendered standalone with `active` prop.
 */
export default function ConfettiBackground({ active = true, density = 1 }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const rafRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(devicePixelRatio || 1, 2)

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobileScale = window.innerWidth < 640 ? 0.5 : 1
    const COLORS = ['#f43f5e', '#fb7185', '#f5a8c0', '#e8c88a', '#c4b5fd', '#fdfbf7']

    const spawn = () => {
      const p = particlesRef.current
      // cap particles for perf
      if (p.length > 260 * density * mobileScale) return
      p.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * 120,
        vx: (Math.random() - 0.5) * 1.2,
        vy: Math.random() * 2 + 1.2,
        size: Math.random() * 7 + 3,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.15,
        circle: Math.random() < 0.35,
        alpha: 0.9,
      })
    }

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      if (!reduced) {
        const rate = 3 * density * mobileScale
        for (let i = 0; i < rate; i++) if (Math.random() < rate - Math.floor(rate) + 0.5) spawn()
        if (Math.random() < rate % 1) spawn()
      }
      particlesRef.current = particlesRef.current.filter(
        (pt) => pt.y < window.innerHeight + 30 && pt.alpha > 0.02
      )
      for (const pt of particlesRef.current) {
        pt.x += pt.vx + Math.sin(pt.y * 0.02) * 0.5
        pt.y += pt.vy
        pt.vy += 0.015
        pt.rot += pt.vr
        pt.alpha -= 0.0012
        ctx.save()
        ctx.globalAlpha = pt.alpha
        ctx.translate(pt.x, pt.y)
        ctx.rotate(pt.rot)
        ctx.fillStyle = pt.color
        if (pt.circle) {
          ctx.beginPath()
          ctx.arc(0, 0, pt.size * 0.5, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillRect(-pt.size * 0.3, -pt.size * 0.5, pt.size * 0.6, pt.size)
        }
        ctx.restore()
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('resize', resize)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      particlesRef.current = []
    }
  }, [active, density])

  if (!active) return null
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[60]"
      aria-hidden
    />
  )
}
