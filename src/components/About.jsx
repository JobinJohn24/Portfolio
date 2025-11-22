import { useEffect, useRef, useState } from 'react'
import { FaDna, FaRocket, FaLaptopCode, FaChartLine } from 'react-icons/fa'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const highlights = [
    {
      icon: <FaDna className="text-primary-cyan" size={40} />,
      title: 'Bioinformatics',
      description: 'Specialized in genomics and computational biology',
      color: 'from-primary-cyan to-primary-teal',
    },
    {
      icon: <FaLaptopCode className="text-accent-green" size={40} />,
      title: 'Data Science',
      description: 'Machine learning and statistical analysis',
      color: 'from-accent-green to-primary-teal',
    },
    {
      icon: <FaRocket className="text-primary-orange" size={40} />,
      title: 'Innovation',
      description: 'Space-inspired problem solving approaches',
      color: 'from-primary-orange to-accent-pink',
    },
    {
      icon: <FaChartLine className="text-accent-purple" size={40} />,
      title: 'Analytics',
      description: 'Data-driven research and insights',
      color: 'from-accent-purple to-accent-pink',
    },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 bg-gradient-to-b from-dark-bg to-dark-surface"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div className={`space-y-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a Data Science student at{' '}
              <span className="text-primary-cyan font-semibold">Temple University</span>, specializing in{' '}
              <span className="text-primary-teal font-semibold">Bioinformatics and Genomics</span>. With an A.A.S. in
              Biotechnology from Bucks County Community College, I bring a unique perspective that bridges wet-lab
              experience with computational expertise.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              My journey began in the lab as a Specimen Accessioner at DrugScan, Inc., and as a Pharmacy Technician at
              Walgreens, where I developed a deep appreciation for precision, data integrity, and regulatory compliance.
              These experiences sparked my transition into computational biology, where I now leverage programming and
              machine learning to tackle complex biological questions.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              I'm passionate about using data science to uncover insights in genomics, develop predictive models for
              healthcare, and explore computational approaches inspired by both biology and space exploration. Whether
              it's analyzing GC content in pathogenic bacteria or building stroke prediction models, I thrive on
              projects that combine rigorous analysis with real-world impact.
            </p>

            <p className="text-gray-300 text-lg leading-relaxed">
              Beyond bioinformatics, I'm also interested in{' '}
              <span className="text-primary-orange font-semibold">sports analytics</span> and continuously expanding my
              computational toolkit to solve diverse data-driven challenges.
            </p>
          </div>

          {/* Highlights grid */}
          <div className={`grid grid-cols-2 gap-6 ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group relative card text-center hover:scale-110 transition-all duration-300
                          bg-gradient-to-br from-dark-elevated via-dark-surface to-dark-bg
                          hover:shadow-2xl cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10
                              rounded-xl transition-opacity duration-300`}></div>

                <div className="relative z-10">
                  <div className="flex justify-center mb-4 transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text
                               group-hover:bg-gradient-to-r group-hover:${item.color} transition-all duration-300">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{item.description}</p>
                </div>

                {/* Decorative corner elements */}
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary-cyan opacity-0
                              group-hover:opacity-100 transition-opacity duration-300 rounded-tr-xl"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary-orange opacity-0
                              group-hover:opacity-100 transition-opacity duration-300 rounded-bl-xl"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
