import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Resume from './components/Resume'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background overlay */}
      <div
        className="fixed inset-0 z-0 opacity-40 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: 'url(/portfolio_background.jpeg)' }}
      />

      {/* Animated gradient overlay */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-primary-cyan/10 via-accent-purple/10 to-primary-orange/10 animate-gradient-x"
           style={{ backgroundSize: '400% 400%' }} />

      {/* Main content */}
      <div className="relative z-10">
        <Navbar scrolled={scrolled} />
        <Hero />
        <About />
        <Resume />
        <Projects />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
