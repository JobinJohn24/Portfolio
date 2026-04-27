import { useEffect, useRef, useState } from 'react'
import { FaGithub, FaExternalLinkAlt, FaStar } from 'react-icons/fa'

// 1. Define the username once here
const GITHUB_USERNAME = 'YOUR_GITHUB_USERNAME';

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const sectionRef = useRef(null)

  // ... (keep your existing useEffect and categories array) ...

  // 2. Update the github URLs to use template literals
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

  // ... (keep your existing filteredProjects, featuredProjects, and return UI logic exactly as is) ...
