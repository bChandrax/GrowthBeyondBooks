export default function QuarterlyFolio() {
  return (
    <div className="folio">
      <div className="folio__inner">
        <div className="folio__card paper-card">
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

              <button className="folio__btn handwritten">
                <span className="material-symbols-outlined">mail</span>
                Subscribe to the Archive
              </button>
            </div>

            {/* Right — image */}
            <div className="folio__visual">
              <div className="folio__img-wrap">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDatmurd7avcbnjbpHuim9k_fCKufTNNocgnrD39Ha_8VLefsLbrJkOR4XAZ6WIETP-9UX-csnKgX_U5DS6he4fTU7RdEGAZbF-zIIZOT25c645j77aB9y6UqoDyuvJbdxKxxu-uY5igdoKe1pqTf40ceWkHuDtOTvd255Xhs-nDEwVLIDZyHCJYisHFlgfwBzY5AZxFX2ERJgFTNYx7Vf3fs6ozzTAa2mA0lavxLXcNkqd2s78T97b89JNSVZPzM__-KLzX_yHMg"
                  alt="elegant dark emerald book with gold embossed lettering resting on a sun-dappled wooden table"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
