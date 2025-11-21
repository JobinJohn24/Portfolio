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
    {
      id: 1,
      name: 'Genomic Composition Analysis',
      description:
        'Comparative GC-content analysis for pathogenic vs non-pathogenic E. coli using Python, Biopython, and Jupyter. Includes statistical analysis, automated pipelines, and comprehensive visualizations.',
      category: 'Bioinformatics & Genomics',
      tags: ['Python', 'Biopython', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
      github: 'https://github.com/<USERNAME>/genomic-composition-analysis',
      demo: null,
      featured: true,
    },
    {
      id: 2,
      name: 'Stroke Prediction Model',
      description:
        'Machine learning model predicting stroke risk from clinical and lifestyle features. Implemented logistic regression, random forest, and XGBoost with comprehensive evaluation metrics including ROC AUC and calibration curves.',
      category: 'Machine Learning & Data Science',
      tags: ['Python', 'scikit-learn', 'XGBoost', 'Pandas', 'SMOTE', 'Jupyter'],
      github: 'https://github.com/<USERNAME>/stroke-prediction-model',
      demo: null,
      featured: true,
    },
    // Add more projects here as needed
    {
      id: 3,
      name: 'Phylogenetic Tree Builder',
      description: 'Tool for constructing and visualizing phylogenetic trees from sequence alignment data using neighbor-joining and maximum likelihood methods.',
      category: 'Bioinformatics & Genomics',
      tags: ['Python', 'Biopython', 'ETE Toolkit', 'BLAST'],
      github: 'https://github.com/<USERNAME>/phylogenetic-tree-builder',
      demo: null,
      featured: false,
    },
    {
      id: 4,
      name: 'RNA-Seq Analysis Pipeline',
      description: 'Automated pipeline for RNA sequencing data analysis including quality control, alignment, and differential expression analysis.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'Bioconductor', 'DESeq2', 'Bash'],
      github: 'https://github.com/<USERNAME>/rnaseq-pipeline',
      demo: null,
      featured: false,
    },
    {
      id: 5,
      name: 'NBA Player Performance Predictor',
      description: 'Predictive model for NBA player performance metrics using historical game data and advanced statistics.',
      category: 'Sports & Games Analytics',
      tags: ['Python', 'scikit-learn', 'Pandas', 'Plotly'],
      github: 'https://github.com/<USERNAME>/nba-performance-predictor',
      demo: null,
      featured: false,
    },
    {
      id: 6,
      name: 'Protein Structure Analyzer',
      description: 'Tool for analyzing protein structures, calculating properties, and visualizing molecular interactions.',
      category: 'Bioinformatics & Genomics',
      tags: ['Python', 'Biopython', 'PyMOL', 'NumPy'],
      github: 'https://github.com/<USERNAME>/protein-structure-analyzer',
      demo: null,
      featured: false,
    },
    {
      id: 7,
      name: 'Galaxy Classifier',
      description: 'Convolutional neural network for classifying galaxy morphologies from astronomical survey images.',
      category: 'Computational Physics / Astro',
      tags: ['Python', 'TensorFlow', 'Keras', 'NumPy'],
      github: 'https://github.com/<USERNAME>/galaxy-classifier',
      demo: null,
      featured: false,
    },
    {
      id: 8,
      name: 'Bioinformatics CLI Toolkit',
      description: 'Command-line interface toolkit with utilities for common bioinformatics tasks including sequence manipulation and file format conversion.',
      category: 'Tools & Utilities',
      tags: ['Python', 'Bash', 'Biopython', 'CLI'],
      github: 'https://github.com/<USERNAME>/bio-cli-toolkit',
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

        {/* Note about GitHub username */}
        <div className={`mt-12 text-center ${isVisible ? 'animate-fade-in delay-400' : 'opacity-0'}`}>
          <p className="text-gray-500 text-sm">
            Note: Replace <code className="text-primary-cyan">&lt;USERNAME&gt;</code> in project links with your actual
            GitHub username
          </p>
        </div>
      </div>
    </section>
  )
}

export default Projects
