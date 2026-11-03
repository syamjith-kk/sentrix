import { useEffect, useRef } from 'react'

// Background network. `scene.current` = { infected: 0..1, secure: 0..1 } driven by scroll.
export default function NetworkCanvas({ scene }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const css = getComputedStyle(document.documentElement)
    const C = {
      base: '#3a4a75',
      cyan: css.getPropertyValue('--cyan').trim() || '#22e4ff',
      danger: css.getPropertyValue('--danger').trim() || '#ff5a4d',
    }
    let w, h, nodes = [], raf, link

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = w < 700 ? 45 : 90
      link = w < 700 ? 110 : 150
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: reduce ? 0 : (Math.random() - 0.5) * 0.25,
        vy: reduce ? 0 : (Math.random() - 0.5) * 0.25,
        ph: Math.random() * 6.28,
      }))
      // infection spreads outward from node 0, ordered by distance
      const o = nodes[0]
      const ranked = [...nodes].sort((a, b) => Math.hypot(a.x - o.x, a.y - o.y) - Math.hypot(b.x - o.x, b.y - o.y))
      ranked.forEach((n, i) => (n.order = i / (count - 1)))
    }

    const state = (n) => {
      const { infected, secure } = scene.current
      if (secure > n.order) return 'secure'
      if (infected > n.order) return 'infected'
      return 'base'
    }
    const color = (s) => (s === 'secure' ? C.cyan : s === 'infected' ? C.danger : C.base)

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > w) n.vx *= -1
        if (n.y < 0 || n.y > h) n.vy *= -1
        n.s = state(n)
      }
      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < link) {
            ctx.globalAlpha = (1 - d / link) * 0.5
            ctx.strokeStyle = a.s === b.s ? color(a.s) : C.base
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        const pulse = reduce ? 0 : Math.sin(t / 700 + n.ph) * 0.8
        ctx.globalAlpha = n.s === 'base' ? 0.7 : 1
        ctx.fillStyle = color(n.s)
        if (n.s !== 'base') { ctx.shadowColor = color(n.s); ctx.shadowBlur = 12 } else ctx.shadowBlur = 0
        ctx.beginPath(); ctx.arc(n.x, n.y, 2.4 + pulse, 0, 6.28); ctx.fill()
      }
      ctx.shadowBlur = 0
      raf = requestAnimationFrame(draw)
    }

    build()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', build)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', build) }
  }, [scene])

  return <canvas ref={ref} className="net-canvas" aria-hidden="true" />
}