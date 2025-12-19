import { useEffect, useRef } from 'react'

export default function WaveFooter({ height = 140, bg = '#fdfbf7' }) {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1))
    const ctx = canvas.getContext('2d')
    let raf = 0
    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      canvas.width = Math.floor(rect.width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${rect.width}px`
      canvas.style.height = `${height}px`
    }
    resize()
    window.addEventListener('resize', resize)
    const layers = [
      { amp: 12, len: 0.012, speed: 0.5, color: bg, alpha: 1.0 },
      { amp: 18, len: 0.010, speed: 0.35, color: bg, alpha: 0.8 },
      { amp: 24, len: 0.008, speed: 0.25, color: bg, alpha: 0.6 },
    ]
    let t = 0
    function draw() {
      t += 0.016
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const w = canvas.width
      const h = canvas.height
      // soft glow at top edge
      const gradTop = ctx.createLinearGradient(0, 0, 0, h)
      gradTop.addColorStop(0, 'rgba(255,255,255,0.0)')
      gradTop.addColorStop(0.6, 'rgba(255,255,255,0.0)')
      gradTop.addColorStop(1, 'rgba(255,255,255,0.85)')
      ctx.fillStyle = gradTop
      ctx.fillRect(0, 0, w, h)
      for (let i = 0; i < layers.length; i++) {
        const { amp, len, speed, color, alpha } = layers[i]
        ctx.beginPath()
        const baseY = h * 0.35 + i * 10 * dpr
        for (let x = 0; x <= w; x += Math.max(1, 2 * dpr)) {
          const y = baseY + Math.sin((x * len) + t * speed * 2) * amp * dpr
          if (x === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.lineTo(w, h)
        ctx.lineTo(0, h)
        ctx.closePath()
        ctx.fillStyle = color
        ctx.globalAlpha = alpha
        ctx.fill()
        ctx.globalAlpha = 1
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [height, bg])
  return <canvas ref={ref} className="banner-canvas" />
}
