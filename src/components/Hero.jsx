export default function Hero() {
  return (
    <div className="hero">
      {/* Ambient glows */}
      <div className="hero__glow-1" aria-hidden="true" />
      <div className="hero__glow-2" aria-hidden="true" />

      <div className="hero__grid">
        {/* Left — text */}
        <div className="hero__content">
          <span className="hero__eyebrow handwritten">
            Est. 2024 • Editorial Archive
          </span>

          <h1 className="hero__headline">
            Failing isn't <br />
            the end—it's just <br />
            <span className="hero__headline-accent">the beginning.</span>
          </h1>

          <p className="hero__body handwritten">
            Moving beyond the theory of literature into the practice of growth.
            We archive the journey of becoming through resilient community and
            shared impact.
          </p>

          <div className="hero__actions">
            <button className="hero__btn-primary handwritten">
              Start Your Journey
            </button>
            <button className="hero__btn-secondary handwritten">
              Read the Mission
            </button>
          </div>
        </div>

        {/* Right — image stack */}
        <div className="hero__visual">
          <div className="hero__img-main paper-card tape-effect">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOXgjMmR6udzHl3le4tbXWzLD7CtMcuTUqDXt2TG_0bpVE0xzhLfc6nKXk0N279sI0wv1AjQ_RDucwTQhb_VQkl9LIP4Njm1CUNbkhZWdfelwFN3AQN4vlR5TsYbmz4vQy3PIG4v-jjVY1l5zTcWvWwQNl-6GhO6-mcsx-Zlw0TW2mJlaevQEY-OtkuOqe--VgKQEF1lEFrs6JVgyXpXhb4rTgXibl0PigPfF11Yz3MB4huw0VG0LBW6USexACuS_mZUqxxegjdg"
              alt="minimalist architectural photo of a modern library with clean lines and soft natural lighting"
            />
          </div>

          <div className="hero__img-inset paper-card tape-effect">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQpcw9j9QaJF1_1sj8AqbSildmbnHzaN5xX_ZlcmZYFhuCLjjbkdm3y-Vagjm9rvuik_13yVSje2CNGdvr_UDjAOwyBqFKyvQFR4I6DnE2ShflM2rmsvUzuL0mxpUiCzPOTXFCGw3Y-86wEb_82CWyY3zV-VNhbLSrK6mtj9qN-5pxPtiCPZJAMHOKrhDbHjErgEtpmRjHoFjHGbtTDdixpOX_TFnUn63SKzgfoN1oOtDxfTYtNpUIEeg40FEbrDcg-_TYe_kFTw"
              alt="close-up of tactile linen book cover and a sprig of dried eucalyptus on a stone surface"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
