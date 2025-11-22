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
        <div className="mb-8 animate-fade-in relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan via-primary-orange to-accent-purple blur-3xl opacity-30 animate-pulse-slow"></div>
          <img
            src="/portfolio_logo.jpeg"
            alt="Jobin John Logo"
            className="h-32 w-32 md:h-40 md:w-40 mx-auto object-contain animate-float relative z-10
                       hover:scale-110 transition-transform duration-300 drop-shadow-2xl
                       hover:drop-shadow-[0_0_30px_rgba(0,229,255,0.8)]"
          />
        </div>

        {/* Name */}
        <h1 className="text-6xl md:text-8xl font-extrabold mb-6 animate-slide-up delay-100">
          <span className="text-gradient glow-cyan hover:scale-105 inline-block transition-transform duration-300">
            Jobin John
          </span>
        </h1>

        {/* Title */}
        <h2 className="text-2xl md:text-4xl font-bold mb-6 animate-slide-up delay-200">
          <span className="bg-gradient-to-r from-primary-cyan via-primary-teal to-accent-green bg-clip-text text-transparent">
            Data Science & Bioinformatics Student
          </span>
        </h2>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-12 animate-slide-up delay-300 leading-relaxed">
          Bridging <span className="text-primary-cyan font-semibold">genomics</span>,{' '}
          <span className="text-primary-orange font-semibold">machine learning</span>, and{' '}
          <span className="text-accent-purple font-semibold">space-inspired innovation</span> to solve complex computational problems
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
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
          <button
            onClick={() => scrollToSection('#about')}
            className="text-primary-cyan hover:text-primary-orange transition-all duration-300
                       hover:scale-125 drop-shadow-[0_0_10px_rgba(0,229,255,0.8)]
                       hover:drop-shadow-[0_0_20px_rgba(255,112,67,0.8)]"
            aria-label="Scroll down"
          >
            <FaChevronDown size={36} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
