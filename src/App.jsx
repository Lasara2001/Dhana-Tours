import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Packages from './components/Packages'
import About from './components/About'
import Reviews from './components/Reviews'
import Reservations from './components/Reservations'
import Footer from './components/Footer'

function AppRoutes() {
  const [reservationType, setReservationType] = useState('taxi')
  const location = useLocation()
  const navigate = useNavigate()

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
  }, [location.pathname])

  const handleServiceBook = (type, event) => {
    event.preventDefault()
    setReservationType(type)
    navigate('/reservations')
  }

  return (
    <>
      <Navbar />
      <Routes>
        <Route
            path="/"
            element={(
                <>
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
            )}
        />
        <Route
          path="/services"
          element={(
            <>
              <main className="pt-20">
                <Services standalone onBook={handleServiceBook} />
              </main>
              <Footer />
            </>
          )}
        />
        <Route
          path="/packages"
          element={(
            <>
              <main className="pt-20"><Packages /></main>
              <Footer />
            </>
          )}
        />
        <Route
          path="/reservations"
          element={(
            <>
              <main className="pt-20">
                <Reservations type={reservationType} onTypeChange={setReservationType} />
              </main>
              <Footer />
            </>
          )}
        />
        <Route
          path="/about"
          element={(
            <>
              <main className="pt-20"><About /></main>
              <Footer />
            </>
          )}
        />
        <Route
          path="/reviews"
          element={(
            <>
              <main className="pt-20"><Reviews /></main>
              <Footer />
            </>
          )}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App