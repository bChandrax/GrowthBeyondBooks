import { useState } from 'react'
import { useInView } from '../hooks/useAnimations.js'

export default function QuarterlyFolio() {
  const [ref, visible]     = useInView()
  const [stamped, setStamped] = useState(false)

  const handleSubscribe = () => {
    if (stamped) return
    setStamped(true)
    setTimeout(() => setStamped(false), 2200)
  }

  return (
    <div className="folio" ref={ref}>
      <div className="folio__inner">
        <div className={`folio__card paper-card${visible ? ' folio__card--in' : ''}`}>
          {/* Background decorative icon */}
          <div className="folio__bg-icon" aria-hidden="true">
            <span className="material-symbols-outlined">book_5</span>
          </div>

          <div className="folio__grid">
            {/* Left — text */}
            <div>
              <h2 className="folio__title handwritten">The Quarterly Folio</h2>

              <p className="folio__body handwritten">
                Our limited-run archival publication featuring long-form essays,
                botanical illustrations, and strategic guides for the upcoming
                season.
              </p>

              {/* Stamp-press subscribe button */}
              <div className="folio__btn-wrap">
                <button
                  className={`folio__btn handwritten${stamped ? ' folio__btn--stamped' : ''}`}
                  onClick={handleSubscribe}
                >
                  <span className="material-symbols-outlined">mail</span>
                  Subscribe to the Archive
                </button>
                {stamped && (
                  <span className="folio__stamp handwritten" aria-live="polite">
                    ✓ You're in!
                  </span>
                )}
              </div>
            </div>

            {/* Right — image */}
            <div className="folio__visual">
              <div className="folio__img-wrap">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDatmurd7avcbnjbpHuim9k_fCKufTNNocgnrD39Ha_8VLefsLbrJkOR4XAZ6WIETP-9UX-csnKgX_U5DS6he4fTU7RdEGAZbF-zIIZOT25c645j77aB9y6UqoDyuvJbdxKxxu-uY5igdoKe1pqTf40ceWkHuDtOTvd255Xhs-nDEwVLIDZyHCJYisHFlgfwBzY5AZxFX2ERJgFTNYx7Vf3fs6ozzTAa2mA0lavxLXcNkqd2s78T97b89JNSVZPzM__-KLzX_yHMg"
                  alt="elegant dark emerald book with gold embossed lettering"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
