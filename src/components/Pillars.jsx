const PILLARS = [
  {
    id: 1,
    icon: 'auto_stories',
    title: 'Curated Insight',
    body: 'A distilled collection of timeless principles, extracted from the world\'s most influential texts and adapted for modern implementation.',
    cta: 'Learn More',
  },
  {
    id: 2,
    icon: 'diversity_3',
    title: 'Communal Growth',
    body: 'Growth is not a solitary endeavor. Join a network of resilient individuals dedicated to collective elevation and mutual support.',
    cta: 'Explore Circles',
  },
  {
    id: 3,
    icon: 'eco',
    title: 'Active Impact',
    body: 'Transmute your learning into tangible outcomes. We provide the framework for civic contribution and ecological restoration.',
    cta: 'View Projects',
  },
]

export default function Pillars() {
  return (
    <div className="pillars">
      <div className="pillars__inner">
        {/* Header */}
        <div className="pillars__header">
          <h2 className="pillars__title handwritten">The Three Pillars</h2>
          <div className="pillars__title-rule" />
        </div>

        {/* Cards grid */}
        <div className="pillars__grid">
          {PILLARS.map(({ id, icon, title, body, cta }) => (
            <div key={id} className={`pillar-card tape-effect pillar-card--${id}`}>
              {/* Dark hover overlay */}
              <div className="pillar-card__overlay" aria-hidden="true" />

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
                    <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>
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
