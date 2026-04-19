import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Philosophy from './components/Philosophy.jsx'
import Pillars from './components/Pillars.jsx'
import QuarterlyFolio from './components/QuarterlyFolio.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main className="main-content">
        <section id="mission">
          <Hero />
        </section>
        <div className="torn-divider torn-divider--top-low"></div>
        <section id="philosophy">
          <Philosophy />
        </section>
        <div className="torn-divider torn-divider--bottom-low"></div>
        <section id="pillars">
          <Pillars />
        </section>
        <div className="torn-divider torn-divider--top-faint"></div>
        <section id="folio">
          <QuarterlyFolio />
        </section>
      </main>
      <Footer />
    </>
  )
}
