import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Packages from './components/Packages'
import About from './components/About'
import Reviews from './components/Reviews'
import Reservations from './components/Reservations'
import Footer from './components/Footer'

function App() {
  const [reservationType, setReservationType] = useState('taxi')

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (!('IntersectionObserver' in window) || prefersReducedMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    document.documentElement.classList.add('motion-ready')
    targets.forEach((target) => observer.observe(target))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero onBook={setReservationType} />
        <Services onBook={setReservationType} />
        <Packages />
        <Reservations type={reservationType} onTypeChange={setReservationType} />
        <About />
        <Reviews />
      </main>
      <Footer />
    </>
  )
}

export default App