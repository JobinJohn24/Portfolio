import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = ({ scrolled }) => {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Resume', href: '#resume' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ]

  const handleClick = (e, href) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-gradient-to-r from-dark-bg via-dark-surface to-dark-bg backdrop-blur-md shadow-2xl shadow-primary-cyan/20 border-b-2 border-primary-cyan/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" onClick={(e) => handleClick(e, '#hero')}
             className="flex items-center space-x-3 group">
            <img src="/portfolio_logo.jpeg" alt="Jobin John Logo"
                 className="h-12 w-12 object-contain transform group-hover:scale-110 group-hover:rotate-12
                          transition-all duration-300 drop-shadow-[0_0_10px_rgba(0,229,255,0.5)]
                          group-hover:drop-shadow-[0_0_20px_rgba(0,229,255,0.8)]" />
            <span className="text-xl font-bold text-gradient group-hover:scale-105 transition-transform duration-300">
              Jobin John
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="relative px-4 py-2 text-gray-300 hover:text-white font-semibold
                         transition-all duration-300 group overflow-hidden rounded-lg"
              >
                <span className="relative z-10">{link.name}</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan to-primary-teal
                              scale-x-0 group-hover:scale-x-100 transition-transform duration-300
                              origin-left opacity-20"></div>
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-cyan to-primary-orange
                              scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-primary-cyan transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-dark-surface border-t border-gray-800">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="block text-gray-300 hover:text-primary-cyan transition-colors duration-200 font-medium py-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
