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
    'Clinical & Health Data Science',
    'Sports Analytics & Games',
    'Physics & Simulation',
    'Core CS & Foundations',
  ]

  const projectsData = [
    // ---------- Bioinformatics & Genomics ----------
    {
      id: 1,
      name: 'DeBruijn Genome Assembly',
      description: 'Complete De Bruijn graph genome assembly pipeline in R for reconstructing genomes from short-read data.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'bioinformatics', 'graph-theory', 'genome-assembly', 'sequence-analysis', 'k-mers', 'FASTA'],
      github: 'https://github.com/JobinJohn24/DeBruijn_Genome_Assembly',
      demo: null,
      featured: true,
    },
    {
      id: 2,
      name: 'Cross-Species GC Content',
      description: 'Statistical comparison and visualization of GC content across species using ANOVA, t-tests, and post-hoc analysis.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'bioinformatics', 'genomics', 'rna-seq', 'computational-biology', 'sequence-analysis', 'k-mers'],
      github: 'https://github.com/JobinJohn24/Cross-Species-GC-Content',
      demo: null,
      featured: true,
    },
    {
      id: 3,
      name: 'DNA Risk Classification',
      description: 'Bioinformatics pipeline integrating multiple structural and biological metrics to classify DNA sequences by risk.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'bioinformatics', 'risk-scoring', 'sequence-analysis', 'variant-calling'],
      github: 'https://github.com/JobinJohn24/DNA_Risk_Classification',
      demo: null,
      featured: true,
    },
    {
      id: 4,
      name: 'Bacterial Growth Simulation',
      description: 'R-based ODE model simulating bacterial growth under antibiotic exposure with parameter fitting and dosing optimization.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'computational-biology', 'biostatistics', 'ode-model', 'bacterial-growth', 'microbial-dynamics'],
      github: 'https://github.com/JobinJohn24/Bacterial_Growth_Simulation',
      demo: null,
      featured: false,
    },

    // ---------- Clinical & Health Data Science ----------
    {
      id: 5,
      name: 'Stroke Prediction Model',
      description: 'Machine learning model predicting stroke risk from clinical and lifestyle data with full pipeline from EDA to interpretability.',
      category: 'Clinical & Health Data Science',
      tags: ['Python', 'machine-learning', 'biostatistics', 'predictive-modeling', 'clinical-data', 'Jupyter'],
      github: 'https://github.com/JobinJohn24/Stroke-Prediction-Model',
      demo: null,
      featured: true,
    },
    {
      id: 6,
      name: 'Synthetic Patient Generator',
      description: 'Generative modeling pipeline that creates realistic synthetic patient datasets for privacy-preserving drug development.',
      category: 'Clinical & Health Data Science',
      tags: ['Python', 'bioinformatics', 'synthetic-data', 'drug-discovery', 'clinical-trials', 'Jupyter'],
      github: 'https://github.com/JobinJohn24/Synthetic-Patient-Generator',
      demo: null,
      featured: true,
    },

    // ---------- Sports Analytics & Games ----------
    {
      id: 7,
      name: 'EPL Predictor',
      description: 'Python-based decision tree model that predicts English Premier League match outcomes and powers a betting EV dashboard.',
      category: 'Sports Analytics & Games',
      tags: ['Python', 'sports-analytics', 'decision-trees', 'betting-models', 'data-visualization'],
      github: 'https://github.com/JobinJohn24/EPL-Predictor',
      demo: null,
      featured: true,
    },
    {
      id: 8,
      name: 'Eagles Chess Engine',
      description: 'Philadelphia Eagles–themed chess engine with a C++ SFML GUI, combining classic search algorithms with a custom UI.',
      category: 'Sports Analytics & Games',
      tags: ['C++', 'SFML', 'chess-engine', 'game-dev', 'GUI'],
      github: 'https://github.com/JobinJohn24/Eagles-Chess-Engine',
      demo: null,
      featured: false,
    },

    // ---------- Physics & Simulation ----------
    {
      id: 9,
      name: 'Black Hole Simulator',
      description: 'C++ simulator of particle orbits around a black hole using numerical methods, with 2D/3D visualization of trajectories.',
      category: 'Physics & Simulation',
      tags: ['C++', 'numerical-methods', 'astrophysics', 'simulation', 'visualization'],
      github: 'https://github.com/JobinJohn24/Black-Hole-Simulator',
      demo: null,
      featured: true,
    },

    // ---------- Core CS & Foundations ----------
    {
      id: 10,
      name: 'Data Structures & Algorithms',
      description: 'Implementation of classic data structures and algorithms in C++ with a focus on performance and clean abstractions.',
      category: 'Core CS & Foundations',
      tags: ['C++', 'data-structures', 'algorithms', 'cs-fundamentals'],
      github: 'https://github.com/JobinJohn24/Data_Structures_and_Algorithms',
      demo: null,
      featured: false,
    },
  ]
  // Featured projects from resume
  const projectsData = [
  // ---------- Bioinformatics & Genomics ----------
  {
    id: 1,
    name: 'DeBruijn Genome Assembly',
    description:
      'Complete De Bruijn graph genome assembly pipeline in R for reconstructing genomes from short-read data.',
    category: 'Bioinformatics & Genomics',
    tags: ['R', 'bioinformatics', 'graph-theory', 'genome-assembly', 'sequence-analysis', 'k-mers', 'FASTA'],
    github: 'https://github.com/JobinJohn24/DeBruijn_Genome_Asembly',
    demo: null,
    featured: true,
  },
  {
    id: 2,
    name: 'Cross-Species GC Content',
    description:
      'Statistical comparison and visualization of GC content across species using ANOVA, t-tests, and post-hoc analysis.',
    category: 'Bioinformatics & Genomics',
    tags: ['R', 'bioinformatics', 'genomics', 'ma-seq', 'computational-biology', 'sequence-analysis', 'k-mers'],
    github: 'https://github.com/JobinJohn24/Cross-Species-GC-Content',
    demo: null,
    featured: true,
  },
  {
    id: 3,
    name: 'DNA Risk Classification',
    description:
      'Bioinformatics pipeline integrating multiple structural and biological metrics to classify DNA sequences by risk.',
    category: 'Bioinformatics & Genomics',
    tags: ['R', 'bioinformatics', 'risk-scoring', 'sequence-analysis', 'variant-calling'],
    github: 'https://github.com/JobinJohn24/DNA_Risk_Classification',
    demo: null,
    featured: true,
  },
  {
    id: 4,
    name: 'Bacterial Growth Simulation',
    description:
      'R-based ODE model simulating bacterial growth under antibiotic exposure with parameter fitting and dosing optimization.',
    category: 'Bioinformatics & Genomics',
    tags: ['R', 'computational-biology', 'biostatistics', 'ode-model', 'bacterial-growth', 'microbial-dynamics'],
    github: 'https://github.com/JobinJohn24/Bacterial_Growth_Simulation',
    demo: null,
    featured: false,
  },

  // ---------- Clinical & Health Data Science ----------
  {
    id: 5,
    name: 'Stroke Prediction Model',
    description:
      'Machine learning model predicting stroke risk from clinical and lifestyle data with full pipeline from EDA to interpretability.',
    category: 'Clinical & Health Data Science',
    tags: ['Python', 'machine-learning', 'biostatistics', 'predictive-modeling', 'clinical-data', 'Jupyter'],
    github: 'https://github.com/JobinJohn24/Stroke-Prediction-Model',
    demo: null,
    featured: true,
  },
  {
    id: 6,
    name: 'Synthetic Patient Generator',
    description:
      'Generative modeling pipeline that creates realistic synthetic patient datasets for privacy-preserving drug development.',
    category: 'Clinical & Health Data Science',
    tags: ['Python', 'bioinformatics', 'synthetic-data', 'drug-discovery', 'clinical-trials', 'Jupyter'],
    github: 'https://github.com/JobinJohn24/Synthetic-Patient-Generator',
    demo: null,
    featured: true,
  },

  // ---------- Sports Analytics & Games ----------
  {
    id: 7,
    name: 'EPL Predictor',
    description:
      'Python-based decision tree model that predicts English Premier League match outcomes and powers a betting EV dashboard.',
    category: 'Sports Analytics & Games',
    tags: ['Python', 'sports-analytics', 'decision-trees', 'betting-models', 'data-visualization'],
    github: 'https://github.com/JobinJohn24/EPL-Predictor',
    demo: null,
    featured: true,
  },
  {
    id: 8,
    name: 'Eagles Chess Engine',
    description:
      'Philadelphia Eagles–themed chess engine with a C++ SFML GUI, combining classic search algorithms with a custom UI.',
    category: 'Sports Analytics & Games',
    tags: ['C++', 'SFML', 'chess-engine', 'game-dev', 'GUI'],
    github: 'https://github.com/JobinJohn24/Eagles-Chess-Engine',
    demo: null,
    featured: false,
  },

  // ---------- Physics & Simulation ----------
  {
    id: 9,
    name: 'Black Hole Simulator',
    description:
      'C++ simulator of particle orbits around a black hole using numerical methods, with 2D/3D visualization of trajectories.',
    category: 'Physics & Simulation',
    tags: ['C++', 'numerical-methods', 'astrophysics', 'simulation', 'visualization'],
    github: 'https://github.com/JobinJohn24/Black-Hole-Simulator',
    demo: null,
    featured: true,
  },

  // ---------- Core CS & Foundations ----------
  {
    id: 10,
    name: 'Data Structures & Algorithms',
    description:
      'Implementation of classic data structures and algorithms in C++ with a focus on performance and clean abstractions.',
    category: 'Core CS & Foundations',
    tags: ['C++', 'data-structures', 'algorithms', 'cs-fundamentals'],
    github: 'https://github.com/JobinJohn24/Data_Structures_and_Algorithms',
    demo: null,
    featured: false,
  },
];

  const filteredProjects =
    activeCategory === 'All' ? projectsData : projectsData.filter((project) => project.category === activeCategory)

  const featuredProjects = projectsData.filter((project) => project.featured)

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
        <div className={`mb-12 ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category, index) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`group relative px-6 py-3 rounded-xl font-bold transition-all duration-300 overflow-hidden ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-primary-cyan via-primary-teal to-accent-green text-white shadow-2xl shadow-primary-cyan/50 scale-110'
                    : 'bg-gradient-to-br from-dark-elevated to-dark-surface text-gray-300 hover:text-white border-2 border-gray-800 hover:border-primary-cyan hover:scale-105 hover:shadow-xl hover:shadow-primary-cyan/30'
                }`}
              >
                <span className="relative z-10">{category}</span>
                {activeCategory !== category && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan/20 to-primary-orange/20
                                scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                )}
                {activeCategory === category && (
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-cyan via-primary-teal to-accent-green
                                opacity-100 animate-gradient-x" style={{ backgroundSize: '200% 200%' }}></div>
                )}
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
