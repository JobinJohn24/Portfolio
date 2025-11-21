import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa'

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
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

  const categories = [
    'All',
    'Bioinformatics & Genomics',
    'Machine Learning & Data Science',
    'Computational Physics / Astro',
    'Tools & Utilities',
    'Sports & Games Analytics',
  ]

  // Featured projects from resume
  const projects = [
    // Featured Projects (from resume)
    {
      id: 1,
      name: 'Cross-Species GC Content Analysis',
      description:
        'Statistical comparison of GC content across species using ANOVA and t-tests. RNA-seq analysis exploring genomic composition patterns in computational biology.',
      category: 'Bioinformatics & Genomics',
      tags: ['Jupyter Notebook', 'Bioinformatics', 'RNA-seq', 'Genomics', 'ANOVA', 'Statistical Analysis'],
      github: 'https://github.com/JobinJohn24/Cross-Species-GC-Content',
      demo: null,
      featured: true,
    },
    {
      id: 2,
      name: 'Stroke Prediction Model',
      description:
        'Machine learning model predicting stroke risk from clinical and lifestyle features. Implemented logistic regression, random forest, and XGBoost with comprehensive evaluation metrics including ROC AUC and calibration curves.',
      category: 'Machine Learning & Data Science',
      tags: ['Python', 'Jupyter Notebook', 'Machine Learning', 'Biostatistics', 'XGBoost', 'Predictive Modeling'],
      github: 'https://github.com/JobinJohn24/Stroke-Prediction-Model',
      demo: null,
      featured: true,
    },

    // Bioinformatics & Genomics Projects
    {
      id: 3,
      name: 'DeBruijn Genome Assembly',
      description: 'Complete DeBruijn graph assembly pipeline implemented in R for genome sequence reconstruction. Utilizes k-mer analysis and graph theory for efficient genome assembly from FASTA sequences.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'Bioinformatics', 'Graph Theory', 'FASTA', 'Genome Assembly', 'K-mers', 'Sequence Analysis'],
      github: 'https://github.com/JobinJohn24/DeBruijn_Genome_Assembly',
      demo: null,
      featured: false,
    },
    {
      id: 4,
      name: 'DNA Risk Classification',
      description: 'Innovative bioinformatics pipeline integrating knot theory with five bioinformatics metrics for DNA sequence risk assessment. Combines mathematical topology with computational biology.',
      category: 'Bioinformatics & Genomics',
      tags: ['Python', 'Bioinformatics', 'FASTA', 'Knot Theory', 'DNA Sequencing', 'Machine Learning'],
      github: 'https://github.com/JobinJohn24/DNA_Risk_Classification',
      demo: null,
      featured: false,
    },
    {
      id: 5,
      name: 'Bacterial Growth Simulation',
      description: 'R-based ODE (Ordinary Differential Equations) model simulating bacterial growth dynamics under antibiotic exposure. Explores computational approaches to understanding microbial behavior.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'Computational Biology', 'Biostatistics', 'ODE Modeling', 'Bacterial Growth', 'Pharmacodynamics'],
      github: 'https://github.com/JobinJohn24/Bacterial_Growth_Simulation',
      demo: null,
      featured: false,
    },

    // Machine Learning & Data Science Projects
    {
      id: 6,
      name: 'Synthetic Patient Generator',
      description: 'Generative models simulating synthetic patient datasets for drug development and clinical trials. Creates realistic patient records while maintaining privacy for pharmaceutical research.',
      category: 'Machine Learning & Data Science',
      tags: ['Jupyter Notebook', 'Bioinformatics', 'Drug Discovery', 'Patient Records', 'Clinical Trials', 'Generative Models'],
      github: 'https://github.com/JobinJohn24/Synthetic-Patient-Generator',
      demo: null,
      featured: false,
    },

    // Sports & Games Analytics Projects
    {
      id: 7,
      name: 'EPL Match Predictor',
      description: 'Decision tree machine learning tool predicting English Premier League match outcomes using sports analytics. Analyzes team statistics, player performance, and historical data for betting insights.',
      category: 'Sports & Games Analytics',
      tags: ['Python', 'Sports Analytics', 'Decision Trees', 'Machine Learning', 'Football', 'Data Science'],
      github: 'https://github.com/JobinJohn24/EPL-Predictor',
      demo: null,
      featured: false,
    },
  ]

  const filteredProjects =
    activeCategory === 'All' ? projects : projects.filter((project) => project.category === activeCategory)

  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <section id="projects" ref={sectionRef} className="relative py-20 bg-gradient-to-b from-dark-surface to-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Projects</h2>

        {/* Featured Projects */}
        {activeCategory === 'All' && (
          <div className={`mb-16 ${isVisible ? 'animate-slide-up delay-100' : 'opacity-0'}`}>
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
              <FaStar className="text-primary-orange" />
              <span>Featured Projects</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="card group hover:scale-105 transition-transform duration-300 border-2 border-primary-orange/50"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-xl font-bold text-white group-hover:text-primary-cyan transition-colors">
                      {project.name}
                    </h4>
                    <FaStar className="text-primary-orange" size={20} />
                  </div>
                  <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex space-x-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-gray-300 hover:text-primary-cyan transition-colors"
                    >
                      <FaGithub size={20} />
                      <span>View Code</span>
                    </a>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-gray-300 hover:text-primary-orange transition-colors"
                      >
                        <FaExternalLinkAlt size={18} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className={`mb-8 ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-primary-cyan to-primary-teal text-white shadow-lg shadow-primary-cyan/30'
                    : 'bg-dark-elevated text-gray-300 hover:bg-dark-surface hover:text-primary-cyan border border-gray-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* All Projects Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 ${isVisible ? 'animate-slide-up delay-300' : 'opacity-0'}`}>
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="card group hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h4 className="text-xl font-bold text-white mb-3 group-hover:text-primary-cyan transition-colors">
                {project.name}
              </h4>
              <p className="text-gray-300 mb-4 leading-relaxed line-clamp-3">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.slice(0, 4).map((tag, index) => (
                  <span key={index} className="tag text-xs">
                    {tag}
                  </span>
                ))}
                {project.tags.length > 4 && (
                  <span className="tag text-xs">+{project.tags.length - 4} more</span>
                )}
              </div>
              <div className="flex space-x-4 mt-auto">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-primary-cyan transition-colors"
                >
                  <FaGithub size={18} />
                  <span className="text-sm">Code</span>
                </a>
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-300 hover:text-primary-orange transition-colors"
                  >
                    <FaExternalLinkAlt size={16} />
                    <span className="text-sm">Demo</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No projects found in this category yet. Check back soon!</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
