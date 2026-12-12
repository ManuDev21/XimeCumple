import { useEffect, useRef } from 'react'

const COLORS = ['#f43f5e', '#fb7185', '#f5a8c0', '#e8c88a', '#c4b5fd', '#fdfbf7', '#f9a8d4']

/**
 * Lightweight canvas confetti. `start()` enables ambient falling confetti,
 * `burst(x, y)` fires an explosion, `stop()` halts the loop.
 */
export function useConfetti({ density = 1 } = {}) {
  const canvasRef = useRef(null)
  const apiRef = useRef({ start: () => {}, burst: () => {}, stop: () => {} })
  const densityRef = useRef(density)
  densityRef.current = density

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const particles = []
    let raf = null
    let running = false

    const resize = () => {
      canvas.width = window.innerWidth * devicePixelRatio
      canvas.height = window.innerHeight * devicePixelRatio
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobileScale = window.innerWidth < 640 ? 0.45 : 1

    const push = (x, y, burstMode) => {
      particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * (burstMode ? 10 : 0.7),
        vy: burstMode ? Math.random() * -10 - 2 : Math.random() * 1.5 + 0.7,
        size: Math.random() * 7 + 3,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        shape: Math.random() < 0.3 ? 'circle' : Math.random() < 0.5 ? 'rect' : 'heart',
        life: 1,
        decay: burstMode ? 0.006 + Math.random() * 0.012 : 0.0016,
      })
    }

    const spawnAmbient = () => {
      if (Math.random() < 0.1 * densityRef.current * mobileScale) {
        push(Math.random() * window.innerWidth, -20, false)
      }
    }

    const drawHeart = (x, y, s) => {
      ctx.beginPath()
      ctx.moveTo(x, y + s * 0.35)
      ctx.bezierCurveTo(x, y - s * 0.3, x - s * 0.6, y - s * 0.1, x - s * 0.6, y + s * 0.25)
      ctx.bezierCurveTo(x - s * 0.6, y + s * 0.55, x - s * 0.2, y + s * 0.7, x, y + s * 0.95)
      ctx.bezierCurveTo(x + s * 0.2, y + s * 0.7, x + s * 0.6, y + s * 0.55, x + s * 0.6, y + s * 0.25)
      ctx.bezierCurveTo(x + s * 0.6, y - s * 0.1, x, y - s * 0.3, x, y + s * 0.35)
      ctx.fill()
    }

    const tick = () => {
      if (!running) return
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      if (!reduced) spawnAmbient()

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx + Math.sin((p.y + p.rot * 100) * 0.01) * 0.4
        p.y += p.vy
        p.vy += 0.02
        p.rot += p.vr
        p.life -= p.decay
        if (p.life <= 0 || p.y > window.innerHeight + 40) {
          particles.splice(i, 1)
          continue
        }
        ctx.save()
        ctx.globalAlpha = Math.min(1, p.life * 1.4)
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        if (p.shape === 'heart') {
          ctx.fillStyle = p.color
          drawHeart(0, 0, p.size)
        } else {
          ctx.fillStyle = p.color
          if (p.shape === 'circle') {
            ctx.beginPath()
            ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.fillRect(-p.size * 0.3, -p.size * 0.5, p.size * 0.6, p.size)
          }
        }
        ctx.restore()
      }
      raf = requestAnimationFrame(tick)
    }

    apiRef.current = {
      start: () => {
        if (!running) {
          running = true
          raf = requestAnimationFrame(tick)
        }
      },
      burst: (x, y) => {
        const n = 40 * densityRef.current * mobileScale
        for (let i = 0; i < n; i++) push(x, y, true)
      },
      stop: () => {
        running = false
        if (raf) cancelAnimationFrame(raf)
        particles.length = 0
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      },
    }

    return () => {
      window.removeEventListener('resize', resize)
      apiRef.current.stop()
    }
  }, [])

  return {
    canvasRef,
    startConfetti: () => apiRef.current.start(),
    burstConfetti: (x, y) => apiRef.current.burst(x, y),
    stopConfetti: () => apiRef.current.stop(),
  }
}
