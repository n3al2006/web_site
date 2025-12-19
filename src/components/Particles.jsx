import { useMemo } from 'react'

export default function Particles({ count = 40 }) {
  const items = useMemo(() => {
    return Array.from({ length: count }, () => {
      const left = Math.random() * 100
      const top = Math.random() * 100
      const size = 10 + Math.random() * 6
      const delay = Math.random() * 6
      const duration = 8 + Math.random() * 10
      const driftX = -30 + Math.random() * 60
      const gold = Math.random() > 0.5
      return {
        left,
        top,
        size,
        delay,
        duration,
        driftX,
        color: gold ? 'rgba(212,175,55,.35)' : 'rgba(255,255,255,.2)',
        glow: gold ? '0 0 14px rgba(212,175,55,.6)' : '0 0 10px rgba(255,255,255,.5)',
      }
    })
  }, [count])
  return (
    <div className="particles">
      {items.map((p, i) => (
        <span
          key={i}
          className="particle"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            boxShadow: p.glow,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            ['--driftX']: `${p.driftX}px`,
          }}
        />
      ))}
    </div>
  )
}
