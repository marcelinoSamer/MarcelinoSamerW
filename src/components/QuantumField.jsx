import { useEffect, useRef } from 'react'
import { prefersReduced } from '../lib/motion'
import './QuantumField.css'

/**
 * Cursor-reactive quantum field: drifting "qubit" particles, distance-based
 * entanglement links, ambient spectrum glow, and a pointer that gathers and
 * swirls nearby particles like an observer perturbing the system.
 *
 * Perf: DPR capped, particle count scales to viewport, paused offscreen via
 * IntersectionObserver, single static frame under reduced motion.
 */
export default function QuantumField({ className = '' }) {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const pointer = useRef({ x: -9999, y: -9999, active: false })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d', { alpha: true })
    const reduce = prefersReduced()
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    let w = 0
    let h = 0
    let particles = []
    let blobs = []
    let running = false
    let t = 0
    let LINK = 140

    const rand = (a, b) => a + Math.random() * (b - a)

    function build() {
      const area = Math.min(w, 1700) * Math.min(h, 1100)
      const count = Math.max(26, Math.min(Math.round(area / 13500), w < 720 ? 48 : 120))
      LINK = w < 720 ? 104 : 142
      particles = Array.from({ length: count }, () => ({
        x: rand(0, w),
        y: rand(0, h),
        vx: rand(-0.16, 0.16),
        vy: rand(-0.16, 0.16),
        r: rand(0.8, 2.3),
        hue: rand(186, 266),
        tw: rand(0, Math.PI * 2),
        tws: rand(0.5, 1.5),
      }))
      const big = Math.max(w, h)
      blobs = [
        { x: w * 0.24, y: h * 0.32, r: big * 0.34, hue: 196, vx: 0.05, vy: 0.035 },
        { x: w * 0.78, y: h * 0.66, r: big * 0.30, hue: 256, vx: -0.045, vy: 0.05 },
        { x: w * 0.6, y: h * 0.18, r: big * 0.22, hue: 224, vx: 0.035, vy: -0.045 },
      ]
    }

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      build()
    }

    function frame() {
      t += 0.016
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      // Ambient spectrum glow
      for (const b of blobs) {
        b.x += b.vx
        b.y += b.vy
        if (b.x < -b.r || b.x > w + b.r) b.vx *= -1
        if (b.y < -b.r || b.y > h + b.r) b.vy *= -1
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r)
        g.addColorStop(0, `hsla(${b.hue}, 95%, 60%, 0.11)`)
        g.addColorStop(1, 'hsla(0,0%,0%,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      const p = pointer.current

      // Particles
      for (const a of particles) {
        if (p.active) {
          const dx = p.x - a.x
          const dy = p.y - a.y
          const d2 = dx * dx + dy * dy
          const R = 175
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1
            const f = (1 - d / R) * 0.5
            // attract + perpendicular swirl
            a.vx += ((dx / d) * 0.12 + (-dy / d) * 0.1) * f
            a.vy += ((dy / d) * 0.12 + (dx / d) * 0.1) * f
          }
        }
        a.x += a.vx
        a.y += a.vy
        a.vx = a.vx * 0.985 + rand(-0.006, 0.006)
        a.vy = a.vy * 0.985 + rand(-0.006, 0.006)
        if (a.x < -12) a.x = w + 12
        else if (a.x > w + 12) a.x = -12
        if (a.y < -12) a.y = h + 12
        else if (a.y > h + 12) a.y = -12

        const tw = 0.6 + 0.4 * Math.sin(t * a.tws + a.tw)
        ctx.beginPath()
        ctx.fillStyle = `hsla(${a.hue}, 100%, 71%, ${0.6 * tw})`
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Entanglement links
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i]
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d2 = dx * dx + dy * dy
          if (d2 < LINK * LINK) {
            const d = Math.sqrt(d2)
            let alpha = (1 - d / LINK) * 0.2
            if (p.active) {
              const mx = (a.x + b.x) / 2 - p.x
              const my = (a.y + b.y) / 2 - p.y
              if (mx * mx + my * my < 175 * 175) alpha += 0.22
            }
            ctx.strokeStyle = `hsla(${(a.hue + b.hue) / 2}, 100%, 72%, ${alpha})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // Observer core
      if (p.active) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 160)
        g.addColorStop(0, 'hsla(190,100%,66%,0.1)')
        g.addColorStop(1, 'hsla(0,0%,0%,0)')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }

      ctx.globalCompositeOperation = 'source-over'
      if (running) rafRef.current = requestAnimationFrame(frame)
    }

    resize()
    if (reduce) {
      frame() // one static frame, running stays false
    } else {
      running = true
      rafRef.current = requestAnimationFrame(frame)
    }

    const ro = new ResizeObserver(resize)
    ro.observe(canvas.parentElement)

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !reduce && !running) {
            running = true
            rafRef.current = requestAnimationFrame(frame)
          } else if (!e.isIntersecting) {
            running = false
            cancelAnimationFrame(rafRef.current)
          }
        }
      },
      { threshold: 0 },
    )
    io.observe(canvas)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      pointer.current = { x, y, active: x >= 0 && y >= 0 && x <= w && y <= h }
    }
    const onLeave = () => {
      pointer.current.active = false
    }
    if (!reduce) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('blur', onLeave)
    }

    return () => {
      running = false
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('blur', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className={`qfield ${className}`} aria-hidden="true" />
}
