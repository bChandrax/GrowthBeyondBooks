import { useState, useEffect, useRef } from 'react'

const NAV_LINKS = [
  { label: 'Mission',    href: 'mission'    },
  { label: 'Philosophy', href: 'philosophy' },
  { label: 'Pillars',    href: 'pillars'    },
  { label: 'Folio',      href: 'folio'      },
]

export default function Nav() {
  const [active, setActive]     = useState('mission')
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted]   = useState(false)
  const indicatorRef            = useRef(null)
  const linkRefs                = useRef({})

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = NAV_LINKS.map(l => l.href)
    const observers = []
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.35 }
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  useEffect(() => {
    const activeEl = linkRefs.current[active]
    const indicator = indicatorRef.current
    if (!activeEl || !indicator) return
    const rect = activeEl.getBoundingClientRect()
    const parentRect = activeEl.closest('.nav__links').getBoundingClientRect()
    indicator.style.width = `${rect.width}px`
    indicator.style.left  = `${rect.left - parentRect.left}px`
  }, [active, mounted])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 72
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <nav className={`nav${scrolled ? ' nav--scrolled' : ''}${mounted ? ' nav--mounted' : ''}`}>
      <div className="nav__inner">
        <span className="nav__logo handwritten">Growth Beyond Books</span>

        <ul className="nav__links">
          <div className="nav__indicator" ref={indicatorRef} aria-hidden="true" />
          {NAV_LINKS.map(({ label, href }, i) => (
            <li key={href} style={{ '--i': i }}>
              <button
                ref={el => (linkRefs.current[href] = el)}
                className={`nav__link handwritten${active === href ? ' nav__link--active' : ''}`}
                onClick={() => scrollTo(href)}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        <button className="nav__cta handwritten">Join the Team</button>
      </div>
    </nav>
  )
}
