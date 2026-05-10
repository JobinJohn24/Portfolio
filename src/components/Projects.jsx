// src/components/Projects.jsx
import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa';

// 1. Define the username once here
const GITHUB_USERNAME = 'JobinJohn24';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);

  // Rebuilt useEffect for scroll visibility (keeps it from breaking)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 2. Updated data with template literals
  const projectsData = [
    // ---------- Bioinformatics & Genomics ----------
    {
      id: 1,
      name: 'DeBruijn Genome Assembly',
      description: 'Complete De Bruijn graph genome assembly pipeline in R for reconstructing genomes from short-read data.',
      category: 'Bioinformatics & Genomics',
      github: `https://github.com/${GITHUB_USERNAME}/DeBruijn_Genome_Asembly`,
      tags: ['R', 'bioinformatics', 'graph-theory', 'genome-assembly', 'sequence-analysis', 'k-mers', 'FASTA'],
      demo: null,
      featured: true,
    },
    {
      id: 2,
      name: 'Cross-Species GC Content',
      description: 'Statistical comparison and visualization of GC content across species using ANOVA, t-tests, and post-hoc analysis.',
      category: 'Bioinformatics & Genomics',
      tags: ['Python', 'Jupyter Notebook', 'bioinformatics', 'genomics', 'ma-seq', 'computational-biology', 'sequence-analysis', 'k-mers'],
      github: `https://github.com/${GITHUB_USERNAME}/Cross-Species-GC-Content`,
      demo: null,
      featured: true,
    },
    {
      id: 3,
      name: 'DNA Risk Classification',
      description: 'Bioinformatics pipeline integrating multiple structural and biological metrics to classify DNA sequences by risk.',
      category: 'Bioinformatics & Genomics',
      tags: ['Python', 'fasta', 'knot-theory', 'fasta-sequence', 'bioinformatics', 'risk-scoring', 'sequence-analysis', 'variant-calling'],
      github: `https://github.com/${GITHUB_USERNAME}/DNA_Risk_Classification`,
      demo: null,
      featured: true,
    },
    {
      id: 4,
      name: 'Bacterial Growth Simulation',
      description: 'Pharmacodynamics simulator modeling bacterial growth and antibiotic suppression using live ODE (RK4) solving.',
      category: 'Bioinformatics & Genomics',
      tags: ['R', 'computational-biology', 'biostatistics', 'ode-model', 'bacterial-growth', 'microbial-dynamics'],
      github: `https://github.com/${GITHUB_USERNAME}/Bacterial_Growth_Simulation`,
      demo: null,
      featured: false,
    },

    // ---------- Clinical & Health Data Science ----------
    {
      id: 5,
      name: 'Stroke Prediction Model',
      description: 'Machine learning model predicting stroke risk from clinical and lifestyle data with full pipeline from EDA to interpretability.',
      category: 'Clinical & Health Data Science',
      tags: ['Python', 'Jupyter Notebook', 'machine-learning', 'biostatistics', 'predictive-modeling', 'clinical-data', 'Jupyter'],
      github: `https://github.com/${GITHUB_USERNAME}/Stroke-Prediction-Model`,
      demo: null,
      featured: true,
    },
    {
      id: 6,
      name: 'Synthetic Patient Generator',
      description: 'Generative modeling pipeline that creates realistic synthetic patient datasets for privacy-preserving drug development.',
      category: 'Clinical & Health Data Science',
      tags: ['Python', 'Jupyter Notebook', 'bioinformatics', 'synthetic-data', 'drug-discovery', 'clinical-trials', 'Jupyter'],
      github: `https://github.com/${GITHUB_USERNAME}/Synthetic-Patient-Generator`,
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
      github: `https://github.com/${GITHUB_USERNAME}/EPL-Predictor`,
      demo: null,
      featured: true,
    },
    {
      id: 8,
      name: 'Eagles Chess Engine',
      description: 'Philadelphia Eagles–themed chess engine with a C++ SFML GUI, combining classic search algorithms with a custom UI.',
      category: 'Sports Analytics & Games',
      tags: ['C++', 'SFML', 'chess-engine', 'game-dev', 'GUI'],
      github: `https://github.com/${GITHUB_USERNAME}/Eagles-Chess-Engine`,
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
      github: `https://github.com/${GITHUB_USERNAME}/Black-Hole-Simulator`,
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
      github: `https://github.com/${GITHUB_USERNAME}/Data_Structures_and_Algorithms`,
      demo: null,
      featured: false,
    },
  ];

  // Rebuilt categories and filter logic
  const categories = ['All', ...new Set(projectsData.map(item => item.category))];
  const filteredProjects = activeCategory === 'All' 
    ? projectsData 
    : projectsData.filter(project => project.category === activeCategory);

  return (
    <section id="projects" ref={sectionRef} className="relative py-20 bg-gradient-to-b from-dark-surface to-dark-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>My Projects</h2>
        
        {/* Category Filters */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isVisible ? 'animate-fade-in delay-100' : 'opacity-0'}`}>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category 
                  ? 'bg-gradient-to-r from-primary-cyan to-primary-teal text-white shadow-lg shadow-primary-cyan/30' 
                  : 'bg-dark-elevated border border-gray-700 text-gray-300 hover:border-primary-cyan/50 hover:text-primary-cyan'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className={`card flex flex-col h-full ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex-grow">
                <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                <p className="text-sm text-primary-cyan font-medium mb-4">{project.category}</p>
                <p className="text-gray-400 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-4 mt-auto pt-4 border-t border-gray-800">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center text-gray-400 hover:text-primary-cyan transition-colors duration-200">
                    <FaGithub className="mr-2" /> Code
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center text-primary-cyan hover:text-primary-teal transition-colors duration-200">
                    <FaExternalLinkAlt className="mr-2" /> Live Demo
                  </a>
                )}
                {project.featured && (
                  <span className="ml-auto flex items-center text-yellow-500 text-sm">
                    <FaStar className="mr-1" /> Featured
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
