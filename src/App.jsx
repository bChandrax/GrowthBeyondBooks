import { useEffect, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Philosophy from './components/Philosophy.jsx'
import Pillars from './components/Pillars.jsx'
import QuarterlyFolio from './components/QuarterlyFolio.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const cursorRef      = useRef(null)
  const [progress, setProgress] = useState(0)
  const [loaderDone, setLoaderDone] = useState(false)

  // Hide loader after animation completes (0.9s delay + 0.6s exit = 1.5s)
  useEffect(() => {
    const t = setTimeout(() => setLoaderDone(true), 1600)
    return () => clearTimeout(t)
  }, [])

  // Custom cursor
  useEffect(() => {
    const cursor = cursorRef.current
    if (!cursor) return

    const move = (e) => {
      cursor.style.left = `${e.clientX}px`
      cursor.style.top  = `${e.clientY}px`
    }

    const enlarge = () => cursor.classList.add('cursor--large')
    const shrink  = () => cursor.classList.remove('cursor--large')

    window.addEventListener('mousemove', move)

    // Enlarge on interactive elements
    const targets = document.querySelectorAll('button, a, [role="button"]')
    targets.forEach(el => {
      el.addEventListener('mouseenter', enlarge)
      el.addEventListener('mouseleave', shrink)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      targets.forEach(el => {
        el.removeEventListener('mouseenter', enlarge)
        el.removeEventListener('mouseleave', shrink)
      })
    }
  }, [loaderDone])

  // Scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Page loader */}
      {!loaderDone && (
        <div className="page-loader" aria-hidden="true">
          <span className="page-loader__text handwritten">Growth Beyond Books</span>
        </div>
      )}

      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})`, width: '100%' }}
        aria-hidden="true"
      />

      {/* Custom cursor */}
      <div className="cursor" ref={cursorRef} aria-hidden="true" />

      <Nav />

      <main className="main-content">
        <section id="mission">
          <Hero />
        </section>
        <div className="torn-divider torn-divider--top-low" />
        <section id="philosophy">
          <Philosophy />
        </section>
        <div className="torn-divider torn-divider--bottom-low" />
        <section id="pillars">
          <Pillars />
        </section>
        <div className="torn-divider torn-divider--top-faint" />
        <section id="folio">
          <QuarterlyFolio />
        </section>
      </main>

      <Footer />
    </>
  )
}
