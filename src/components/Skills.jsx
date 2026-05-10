import { useEffect, useRef, useState } from 'react'
import {
  FaPython,
  FaJava,
  FaRProject,
  FaDatabase,
  FaTerminal,
  FaGitAlt,
  FaGithub,
  FaDocker,
  FaCode,
  FaLaptopCode,
  FaMicrosoft,
  FaCloud,
  FaChartBar,
} from 'react-icons/fa'
import { SiJupyter, SiCplusplus, SiJavascript, SiAnthropic, SiOpenai, SiGooglegemini, SiLangchain, SiHuggingface } from 'react-icons/si'

const Skills = () => {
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

  const skillCategories = [
    {
      title: 'Languages',
      icon: <FaCode className="text-primary-cyan" size={28} />,
      skills: [
        { name: 'Python', icon: <FaPython />, color: 'text-blue-400' },
        { name: 'Java', icon: <FaJava />, color: 'text-red-400' },
        { name: 'R', icon: <FaRProject />, color: 'text-blue-500' },
        { name: 'SQL', icon: <FaDatabase />, color: 'text-orange-400' },
        { name: 'Bash/Shell', icon: <FaTerminal />, color: 'text-green-400' },
        { name: 'C++', icon: <SiCplusplus />, color: 'text-blue-500' },
        { name: 'JavaScript', icon: <SiJavascript />, color: 'text-yellow-400' },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      icon: <FaCode className="text-primary-teal" size={28} />,
      skills: [
        { name: 'Biopython', icon: null, color: 'text-primary-cyan' },
        { name: 'Scikit-bio', icon: null, color: 'text-primary-cyan' },
        { name: 'Scikit-learn', icon: null, color: 'text-primary-teal' },
        { name: 'Bioconductor', icon: null, color: 'text-primary-teal' },
        { name: 'ETE Toolkit', icon: null, color: 'text-primary-cyan' },
        { name: 'Pandas', icon: null, color: 'text-blue-400' },
        { name: 'NumPy', icon: null, color: 'text-blue-500' },
        { name: 'Matplotlib', icon: null, color: 'text-orange-400' },
        { name: 'Statsmodels', icon: null, color: 'text-green-400' },
        { name: 'TensorFlow', icon: null, color: 'text-orange-500' },
        { name: 'PyTorch', icon: null, color: 'text-red-500' },
        { name: 'FastAPI', icon: null, color: 'text-teal-400' },
        { name: 'Flask', icon: null, color: 'text-gray-300' },
        { name: 'Streamlit', icon: null, color: 'text-red-400' },
        { name: 'Azure ML', icon: null, color: 'text-blue-400' },
      ],
    },
    {
      title: 'Developer Tools',
      icon: <FaGitAlt className="text-primary-orange" size={28} />,
      skills: [
        { name: 'Git', icon: <FaGitAlt />, color: 'text-orange-500' },
        { name: 'GitHub', icon: <FaGithub />, color: 'text-gray-300' },
        { name: 'Jupyter', icon: <SiJupyter />, color: 'text-orange-400' },
        { name: 'CLI', icon: <FaTerminal />, color: 'text-green-400' },
        { name: 'Docker', icon: <FaDocker />, color: 'text-blue-400' },
        { name: 'VS Code', icon: <FaLaptopCode />, color: 'text-blue-500' },
        { name: 'Claude API', icon: <SiAnthropic />, color: 'text-orange-400' },
        { name: 'OpenAI API', icon: <SiOpenai />, color: 'text-teal-500' },
        { name: 'Gemini API', icon: <SiGooglegemini />, color: 'text-blue-400' },
        { name: 'LangChain', icon: <SiLangchain />, color: 'text-green-500' },
        { name: 'HuggingFace', icon: <SiHuggingface />, color: 'text-yellow-400' },
        { name: 'Microsoft Copilot', icon: <FaMicrosoft />, color: 'text-blue-300' },
        { name: 'Azure OpenAI', icon: <FaCloud />, color: 'text-blue-500' },
        { name: 'Power BI', icon: <FaChartBar />, color: 'text-yellow-500' },
        { name: 'Azure Data Studio', icon: <FaDatabase />, color: 'text-blue-600' },
      ],
    },
    {
      title: 'Specialized Tools',
      icon: <FaDatabase className="text-primary-cyan" size={28} />,
      skills: [
        { name: 'BLAST', icon: null, color: 'text-primary-cyan' },
        { name: 'Clustral Omega', icon: null, color: 'text-primary-teal' },
        { name: 'NCBI Entrez', icon: null, color: 'text-primary-cyan' },
        { name: 'E-utilities API', icon: null, color: 'text-primary-teal' },
      ],
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="relative py-20 bg-dark-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Technical Skills</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.title}
              className={`card ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              {/* Category header */}
              <div className="flex items-center space-x-3 mb-6">
                {category.icon}
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>

              {/* Skills grid */}
              <div className="grid grid-cols-2 gap-4">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="group flex items-center space-x-3 p-3 rounded-lg bg-dark-surface border border-gray-800
                             hover:border-primary-cyan/50 hover:bg-dark-elevated transition-all duration-300 hover:scale-105"
                  >
                    {skill.icon && (
                      <span className={`${skill.color} text-2xl group-hover:scale-110 transition-transform duration-300`}>
                        {skill.icon}
                      </span>
                    )}
                    {!skill.icon && (
                      <div className={`w-2 h-2 rounded-full ${skill.color.replace('text-', 'bg-')}`} />
                    )}
                    <span className="text-gray-300 font-medium group-hover:text-white transition-colors">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* DNA/Rocket themed divider */}
        <div className={`mt-16 text-center ${isVisible ? 'animate-fade-in delay-400' : 'opacity-0'}`}>
          <div className="flex items-center justify-center space-x-4 text-primary-cyan">
            <div className="h-px w-32 bg-gradient-to-r from-transparent to-primary-cyan" />
            <span className="text-4xl">🧬</span>
            <span className="text-4xl">🚀</span>
            <div className="h-px w-32 bg-gradient-to-l from-transparent to-primary-orange" />
          </div>
          <p className="mt-6 text-gray-400 text-lg">
            Combining bioinformatics expertise with data science innovation
          </p>
        </div>
      </div>
    </section>
  )
}

export default Skills
