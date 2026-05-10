import { useEffect, useRef, useState } from 'react'
import {
  FaGraduationCap,
  FaBriefcase,
  FaCode,
  FaTools,
  FaDownload,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaExternalLinkAlt,
} from 'react-icons/fa'

const Resume = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [showResumeOptions, setShowResumeOptions] = useState(false)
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
    {
      name: 'Synthetic Patient Generator',
      tech: 'Python, Jupyter Notebook, Pandas, Generative Models',
      link: '#',
      points: [
        'Developed a generative modeling pipeline to create realistic synthetic patient datasets for privacy-preserving drug development',
        'Implemented algorithms to mimic clinical trial data while maintaining statistical validity and patient privacy',
        'Leveraged Python and Jupyter Notebooks for data preprocessing, exploratory data analysis, and model evaluation',
      ],
    },
    {
      name: 'DNA Risk Classification',
      tech: 'Python, Bioinformatics, Sequence Analysis',
      link: '#',
      points: [
        'Built a bioinformatics pipeline integrating multiple structural and biological metrics to classify DNA sequences by risk',
        'Processed FASTA files and applied custom algorithms to extract complex sequence features for analysis',
        'Evaluated risk-scoring models to identify potentially hazardous genomic variants and structural anomalies',
      ],
    },
  ]

  const skills = {
    languages: ['Java', 'Python', 'R', 'SQL', 'Bash/Shell Scripting', 'C++', 'JavaScript'],
    frameworks: ['Biopython', 'Scikit-bio', 'Scikit-learn', 'Bioconductor', 'ETE Toolkit', 'TensorFlow', 'PyTorch', 'FastAPI', 'Flask', 'Streamlit', 'Azure ML'],
    tools: ['Git', 'Github', 'Jupyter notebook', 'CLI', 'Docker', 'VS Code', 'Claude API', 'OpenAI API', 'Gemini API', 'LangChain', 'HuggingFace', 'Microsoft Copilot', 'Azure OpenAI', 'Power BI', 'Azure Data Studio'],
    libraries: ['Pandas', 'NumPy', 'Matplotlib', 'Statsmodels', 'BLAST/Clustral Omega', 'NBCI Entrez/E-utilities API'],
  }

  return (
    <section id="resume" ref={sectionRef} className="relative py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Resume</h2>

        {/* Download Button with Options */}
        <div className={`text-center mb-12 relative ${isVisible ? 'animate-fade-in delay-100' : 'opacity-0'}`}>
          <button
            onClick={() => setShowResumeOptions(!showResumeOptions)}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <FaDownload />
            <span>Download PDF Resume</span>
          </button>

          {showResumeOptions && (
            <div className="absolute left-1/2 transform -translate-x-1/2 mt-2 w-56 rounded-lg shadow-xl bg-dark-elevated border border-gray-700 z-30 overflow-hidden">
              <div className="py-1">
                <a
                  href="/Jobin_Resume_v2_Hyperlinks.pdf"
                  download
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-dark-surface hover:text-primary-cyan transition-colors duration-200 text-left border-b border-gray-700 last:border-b-0"
                  onClick={() => setShowResumeOptions(false)}
                >
                  <div className="font-bold">v1: Hyperlinks</div>
                  <div className="text-xs text-gray-500">Interactive links included</div>
                </a>
                <a
                  href="/Jobin_Resume_v2_Raw_URL.pdf"
                  download
                  className="block px-4 py-3 text-sm text-gray-300 hover:bg-dark-surface hover:text-primary-cyan transition-colors duration-200 text-left"
                  onClick={() => setShowResumeOptions(false)}
                >
                  <div className="font-bold">v2: Raw & URL</div>
                  <div className="text-xs text-gray-500">Full URLs printed out</div>
                </a>
              </div>
            </div>
          )}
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
