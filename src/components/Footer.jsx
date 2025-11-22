import { FaHeart, FaRocket, FaDna } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-dark-bg border-t border-gray-800">
      {/* Background with logo */}
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: 'url(/portfolio_background.jpeg)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center space-y-4">
          {/* Logo */}
          <img src="/portfolio_logo.jpeg" alt="Jobin John Logo" className="h-16 w-16 object-contain opacity-90" />

          {/* Copyright */}
          <p className="text-gray-400 text-center flex items-center space-x-2">
            <span>© {currentYear} Jobin John. Built with</span>
            <FaHeart className="text-red-500 animate-pulse" />
            <span>using React & Tailwind CSS</span>
          </p>

          {/* Tagline */}
          <div className="flex items-center space-x-3 text-gray-500 text-sm">
            <FaDna className="text-primary-cyan" />
            <span>Data Science</span>
            <span>•</span>
            <span>Bioinformatics</span>
            <span>•</span>
            <span>Genomics</span>
            <FaRocket className="text-primary-orange" />
          </div>

          {/* Back to top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-primary-cyan hover:text-primary-teal transition-colors duration-200 text-sm font-medium"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
