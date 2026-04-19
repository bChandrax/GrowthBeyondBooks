import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Mission',    href: 'mission'    },
  { label: 'Philosophy', href: 'philosophy' },
  { label: 'Pillars',    href: 'pillars'    },
  { label: 'Folio',      href: 'folio'      },
]

export default function Nav() {
  const [active, setActive] = useState('mission')

  // Track which section is in view using IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map(l => l.href)
    const observers = []

    sectionIds.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.4 }
      )
      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach(o => o.disconnect())
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const navHeight = 72
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <nav className="nav">
      <div className="nav__inner">
        <span className="nav__logo handwritten">Growth Beyond Books</span>

        <ul className="nav__links">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <button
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
