import { useEffect, useRef, useState } from 'react'

// Floating ink particle data (generated once)
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  size: 3 + Math.random() * 8,
  x: 5 + Math.random() * 90,
  y: 5 + Math.random() * 90,
  dur: 6 + Math.random() * 10,
  delay: Math.random() * 8,
  drift: (Math.random() - 0.5) * 40,
}))

export default function Hero() {
  const [entered, setEntered]   = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const heroRef                 = useRef(null)

  // Staggered entrance
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 120)
    return () => clearTimeout(t)
  }, [])

  // Parallax on images via mouse
  const handleMouseMove = (e) => {
    const rect = heroRef.current?.getBoundingClientRect()
    if (!rect) return
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top)  / rect.height,
    })
  }

  const px = (mousePos.x - 0.5) * 22
  const py = (mousePos.y - 0.5) * 14

  return (
    <div
      className="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
    >
      {/* Ambient glows */}
      <div className="hero__glow-1" aria-hidden="true" />
      <div className="hero__glow-2" aria-hidden="true" />

      {/* Floating ink particles */}
      <div className="hero__particles" aria-hidden="true">
        {PARTICLES.map(p => (
          <span
            key={p.id}
            className="hero__particle"
            style={{
              width:  `${p.size}px`,
              height: `${p.size}px`,
              left:   `${p.x}%`,
              top:    `${p.y}%`,
              animationDuration:  `${p.dur}s`,
              animationDelay:     `${p.delay}s`,
              '--drift': `${p.drift}px`,
            }}
          />
        ))}
      </div>

      <div className="hero__grid">
        {/* Text column */}
        <div className={`hero__content${entered ? ' hero__content--in' : ''}`}>
          <span className="hero__eyebrow handwritten" style={{ '--delay': '0ms' }}>
            Est. 2024 • Editorial Archive
          </span>

          <h1 className="hero__headline" style={{ '--delay': '120ms' }}>
            Failing isn't <br />
            the end—it's just <br />
            <span className="hero__headline-accent">the beginning.</span>
          </h1>

          <p className="hero__body handwritten" style={{ '--delay': '260ms' }}>
            Moving beyond the theory of literature into the practice of growth.
            We archive the journey of becoming through resilient community and
            shared impact.
          </p>

          <div className="hero__actions" style={{ '--delay': '400ms' }}>
            <button className="hero__btn-primary handwritten">
              Start Your Journey
            </button>
            <button className="hero__btn-secondary handwritten">
              Read the Mission
            </button>
          </div>
        </div>

        {/* Image column — mouse parallax */}
        <div className="hero__visual">
          <div
            className="hero__img-main paper-card tape-effect"
            style={{
              transform: `rotate(3deg) translate(${px * 0.5}px, ${py * 0.5}px)`,
              transition: 'transform 0.6s cubic-bezier(0.23,1,0.32,1)',
            }}
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOXgjMmR6udzHl3le4tbXWzLD7CtMcuTUqDXt2TG_0bpVE0xzhLfc6nKXk0N279sI0wv1AjQ_RDucwTQhb_VQkl9LIP4Njm1CUNbkhZWdfelwFN3AQN4vlR5TsYbmz4vQy3PIG4v-jjVY1l5zTcWvWwQNl-6GhO6-mcsx-Zlw0TW2mJlaevQEY-OtkuOqe--VgKQEF1lEFrs6JVgyXpXhb4rTgXibl0PigPfF11Yz3MB4huw0VG0LBW6USexACuS_mZUqxxegjdg"
              alt="minimalist architectural photo of a modern library"
            />
          </div>

          <div
            className="hero__img-inset paper-card tape-effect"
            style={{
              transform: `rotate(-6deg) translate(${px * -0.8}px, ${py * -0.6}px)`,
              transition: 'transform 0.7s cubic-bezier(0.23,1,0.32,1)',
            }}
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQpcw9j9QaJF1_1sj8AqbSildmbnHzaN5xX_ZlcmZYFhuCLjjbkdm3y-Vagjm9rvuik_13yVSje2CNGdvr_UDjAOwyBqFKyvQFR4I6DnE2ShflM2rmsvUzuL0mxpUiCzPOTXFCGw3Y-86wEb_82CWyY3zV-VNhbLSrK6mtj9qN-5pxPtiCPZJAMHOKrhDbHjErgEtpmRjHoFjHGbtTDdixpOX_TFnUn63SKzgfoN1oOtDxfTYtNpUIEeg40FEbrDcg-_TYe_kFTw"
              alt="close-up of tactile linen book cover and eucalyptus"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
