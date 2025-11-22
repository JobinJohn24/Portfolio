import { FaChevronDown } from 'react-icons/fa'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background overlay with blur */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/portfolio_background.jpeg)',
          filter: 'blur(6px)',
          opacity: 0.35,
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-dark-bg/85 to-dark-bg" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Logo */}
        <div className="mb-8 animate-fade-in">
          <img
            src="/portfolio_logo.jpeg"
            alt="Jobin John Logo"
            className="h-32 w-32 md:h-40 md:w-40 mx-auto object-contain animate-float"
          />
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-slide-up delay-100">
          <span className="text-gradient glow-cyan">Jobin John</span>
        </h1>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-300 mb-6 animate-slide-up delay-200">
          Data Science & Bioinformatics Student
        </h2>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 animate-slide-up delay-300">
          Bridging genomics, machine learning, and space-inspired innovation to solve complex computational problems
          and unlock insights from biological data.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-400">
          <button
            onClick={() => scrollToSection('#resume')}
            className="btn-primary w-full sm:w-auto"
          >
            View Resume
          </button>
          <button
            onClick={() => scrollToSection('#projects')}
            className="btn-secondary w-full sm:w-auto"
          >
            View Projects
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={() => scrollToSection('#about')}
            className="text-primary-cyan hover:text-primary-teal transition-colors duration-200"
            aria-label="Scroll down"
          >
            <FaChevronDown size={32} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
