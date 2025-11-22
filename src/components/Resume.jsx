import { useEffect, useRef, useState } from 'react'
import {
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaTools,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaExternalLinkAlt,
} from 'react-icons/fa'

const Resume = () => {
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

  const education = [
    {
      degree: 'Bachelor of Sciences in Data Science',
      concentration: 'Bioinformatics and Genomics',
      school: 'Temple University',
      location: 'Philadelphia, PA',
      period: 'Aug. 2022 – Present',
    },
    {
      degree: 'Associates of Applied Sciences in Biotechnology',
      school: 'Bucks County Community College',
      location: 'Newtown, PA',
      period: 'Aug. 2019 – May 2021',
    },
  ]

  const experience = [
    {
      title: 'Specimen Accessioner',
      company: 'DrugScan, Inc.',
      location: 'Horsham, PA',
      period: 'Sep. 2023 – Present',
      responsibilities: [
        'Performed quality control checks and ensured accurate specimen processing to maintain integrity of laboratory analyses',
        'Managed and maintained Laboratory Information Management System (LIMS) data for efficient tracking and reporting',
        'Complied with regulatory standards, including HIPAA and CLIA, to uphold patient confidentiality and laboratory best practices',
      ],
    },
    {
      title: 'Pharmacy Technician',
      company: 'Walgreens',
      location: 'Warminster, PA',
      period: 'June 2019 – May 2022',
      responsibilities: [
        'Assisted in accurate and timely medication dispensing while ensuring patient safety',
        'Managed pharmacy inventory, including stock rotation, ordering, and restocking',
        'Processed prescriptions and handled insurance claims to streamline patient access to medications',
        'Proficient in pharmacy management software for prescription entry, billing, and patient record maintenance',
      ],
    },
  ]

  const resumeProjects = [
    {
      name: 'Genomic Composition Analysis',
      tech: 'Python, Biopython, Github, Jupyter lab',
      link: '#',
      points: [
        'Conducted comparative analysis of GC content in pathogenic vs. non-pathogenic E. coli strains to investigate potential correlations with virulence traits',
        'Built automated pipelines for sequence parsing and GC content computation using Python, Biopython, and custom CLI tools; structured the workflow in JupyterLab',
        'Performed statistical analysis with Pandas and NumPy; visualized insights through Matplotlib and Seaborn for clear data communication',
        'Ensured version control and project reproducibility using Git and GitHub, enabling seamless open-source collaboration',
      ],
    },
    {
      name: 'Stroke Prediction Model',
      tech: 'Python, scikit-learn, XGBoost, Github, Jupyter lab',
      link: '#',
      points: [
        'Developed a predictive model for stroke risk using publicly available healthcare dataset with demographics, clinical and lifestyle features',
        'Data preprocessed using median imputation for missing numeric values, and one-hot encoding for categorical variables',
        'Implemented multiple model types: logistic regression (with balanced weights), random forest (class-weighted), XGBoost, and logistic + SMOTE hybrid',
        'Conducted model performance using ROC AUC, Precision-Recall AUC, confusion matrix, and calibration curves (i.e. Brier score)',
      ],
    },
  ]

  const skills = {
    languages: ['Java', 'Python', 'R', 'SQL', 'Bash/Shell Scripting'],
    frameworks: ['Biopython', 'Scikit-bio', 'Scikit-learn', 'Bioconductor', 'ETE Toolkit'],
    tools: ['Git', 'Github', 'Jupyter notebook', 'Command Line Interface', 'Docker', 'VS Code'],
    libraries: ['Pandas', 'NumPy', 'Matplotlib', 'Statsmodels', 'BLAST/Clustral Omega', 'NBCI Entrez/E-utilities API'],
  }

  return (
    <section id="resume" ref={sectionRef} className="relative py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Resume</h2>

        {/* View Resume Button */}
        <div className={`text-center mb-12 ${isVisible ? 'animate-fade-in delay-100' : 'opacity-0'}`}>
          <a
            href="/Jobin's Resume (3) (1).pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <FaExternalLinkAlt />
            <span>View Full Resume</span>
          </a>
        </div>

        {/* Education Section */}
        <div className={`mb-16 ${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
          <div className="flex items-center space-x-3 mb-6">
            <FaGraduationCap className="text-primary-cyan" size={32} />
            <h3 className="text-2xl font-bold text-white">Education</h3>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div key={index} className="card">
                <h4 className="text-xl font-semibold text-white mb-2">{edu.degree}</h4>
                {edu.concentration && (
                  <p className="text-primary-cyan mb-2">Concentration: {edu.concentration}</p>
                )}
                <p className="text-lg text-gray-300 mb-2">{edu.school}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                  <span className="flex items-center space-x-1">
                    <FaMapMarkerAlt />
                    <span>{edu.location}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <FaCalendarAlt />
                    <span>{edu.period}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Experience Section */}
        <div className={`mb-16 ${isVisible ? 'animate-slide-up delay-300' : 'opacity-0'}`}>
          <div className="flex items-center space-x-3 mb-6">
            <FaBriefcase className="text-primary-teal" size={32} />
            <h3 className="text-2xl font-bold text-white">Experience</h3>
          </div>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <div key={index} className="card">
                <h4 className="text-xl font-semibold text-white mb-2">{exp.title}</h4>
                <p className="text-lg text-gray-300 mb-2">{exp.company}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center space-x-1">
                    <FaMapMarkerAlt />
                    <span>{exp.location}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <FaCalendarAlt />
                    <span>{exp.period}</span>
                  </span>
                </div>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Projects from Resume */}
        <div className={`mb-16 ${isVisible ? 'animate-slide-up delay-400' : 'opacity-0'}`}>
          <div className="flex items-center space-x-3 mb-6">
            <FaCode className="text-primary-orange" size={32} />
            <h3 className="text-2xl font-bold text-white">Featured Projects</h3>
          </div>
          <div className="space-y-6">
            {resumeProjects.map((project, index) => (
              <div key={index} className="card">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-semibold text-white">{project.name}</h4>
                  <a
                    href={project.link}
                    className="text-primary-cyan hover:text-primary-teal transition-colors"
                    aria-label="Project link"
                  >
                    <FaExternalLinkAlt size={18} />
                  </a>
                </div>
                <p className="text-sm text-gray-400 mb-4 font-mono">{project.tech}</p>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  {project.points.map((point, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div className={`${isVisible ? 'animate-slide-up delay-500' : 'opacity-0'}`}>
          <div className="flex items-center space-x-3 mb-6">
            <FaTools className="text-primary-cyan" size={32} />
            <h3 className="text-2xl font-bold text-white">Technical Skills</h3>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card">
              <h4 className="text-lg font-semibold text-primary-cyan mb-3">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {skills.languages.map((skill, index) => (
                  <span key={index} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="card">
              <h4 className="text-lg font-semibold text-primary-teal mb-3">Frameworks</h4>
              <div className="flex flex-wrap gap-2">
                {skills.frameworks.map((skill, index) => (
                  <span key={index} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="card">
              <h4 className="text-lg font-semibold text-primary-orange mb-3">Developer Tools</h4>
              <div className="flex flex-wrap gap-2">
                {skills.tools.map((skill, index) => (
                  <span key={index} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="card">
              <h4 className="text-lg font-semibold text-primary-cyan mb-3">Libraries</h4>
              <div className="flex flex-wrap gap-2">
                {skills.libraries.map((skill, index) => (
                  <span key={index} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Resume
