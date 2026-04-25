import { useInView } from '../hooks/useAnimations.js'

const PILLARS = [
  {
    id: 1,
    icon: 'auto_stories',
    title: 'Curated Insight',
    body: "A distilled collection of timeless principles, extracted from the world's most influential texts and adapted for modern implementation.",
    cta: 'Learn More',
    rotation: '-1deg',
  },
  {
    id: 2,
    icon: 'diversity_3',
    title: 'Communal Growth',
    body: 'Growth is not a solitary endeavor. Join a network of resilient individuals dedicated to collective elevation and mutual support.',
    cta: 'Explore Circles',
    rotation: '1deg',
  },
  {
    id: 3,
    icon: 'eco',
    title: 'Active Impact',
    body: 'Transmute your learning into tangible outcomes. We provide the framework for civic contribution and ecological restoration.',
    cta: 'View Projects',
    rotation: '-1deg',
  },
]

export default function Pillars() {
  const [headerRef, headerVisible] = useInView()
  const [gridRef,   gridVisible]   = useInView()

  return (
    <div className="pillars">
      <div className="pillars__inner">
        {/* Header */}
        <div
          ref={headerRef}
          className={`pillars__header${headerVisible ? ' pillars__header--in' : ''}`}
        >
          <h2 className="pillars__title handwritten">The Three Pillars</h2>
          <div className="pillars__title-rule">
            <div className="pillars__title-rule-fill" />
          </div>
        </div>

        {/* Cards grid */}
        <div
          ref={gridRef}
          className="pillars__grid"
        >
          {PILLARS.map(({ id, icon, title, body, cta, rotation }, i) => (
            <div
              key={id}
              className={`pillar-card tape-effect${gridVisible ? ' pillar-card--in' : ''}`}
              style={{
                '--rotation': rotation,
                '--card-delay': `${i * 120}ms`,
              }}
            >
              {/* Dark hover overlay */}
              <div className="pillar-card__overlay" aria-hidden="true" />

              {/* Shine sweep on hover */}
              <div className="pillar-card__shine" aria-hidden="true" />

              {/* Content */}
              <div className="pillar-card__content">
                <div className="pillar-card__icon">
                  <span className="material-symbols-outlined">{icon}</span>
                </div>

                <h3 className="pillar-card__title handwritten">{title}</h3>

                <p className="pillar-card__body handwritten">{body}</p>

                <div className="pillar-card__footer">
                  <button className="pillar-card__link handwritten">
                    {cta}
                    <span className="pillar-card__arrow material-symbols-outlined">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
