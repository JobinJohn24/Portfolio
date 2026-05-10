import { useEffect, useRef, useState } from 'react'
import { FaEnvelope, FaLinkedin, FaGithub, FaPhone, FaPaperPlane } from 'react-icons/fa'
import emailjs from '@emailjs/browser'

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [formStatus, setFormStatus] = useState('')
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // ─── FILL IN YOUR EMAILJS CREDENTIALS BELOW ───────────────────────────────
  const SERVICE_ID = 'service_amsnq6o'   // ← Email Services → your service
  const TEMPLATE_ID = 'template_hg7dk4o'  // ← Email Templates → your template
  const PUBLIC_KEY = 'mdDU8maTTWP6l6SqI'    // ← Account → General → API Keys
  // ──────────────────────────────────────────────────────────────────────────

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setFormStatus('Please fill in all fields.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setFormStatus('Please enter a valid email address.')
      return
    }

    setIsSending(true)

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        PUBLIC_KEY
      )

      setFormStatus('Message received! I will get back to you soon.')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setFormStatus('Something went wrong. Please email me directly.')
      console.error('EmailJS error:', error)
    } finally {
      setIsSending(false)
    }

    setTimeout(() => setFormStatus(''), 5000)
  }

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-primary-cyan" size={24} />,
      label: 'Email',
      value: 'johnjohn8294@gmail.com',
      link: '#',
      action: 'modal',
    },
    {
      icon: <FaPhone className="text-primary-teal" size={24} />,
      label: 'Phone',
      value: '215-485-1630',
      link: 'tel:215-485-1630',
    },
    {
      icon: <FaLinkedin className="text-primary-orange" size={24} />,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      link: 'https://www.linkedin.com/in/jobin-john-0a5942211/',
    },
    {
      icon: <FaGithub className="text-primary-cyan" size={24} />,
      label: 'GitHub',
      value: 'View GitHub Projects',
      link: 'https://github.com/JobinJohn24',
    },
  ]

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 bg-gradient-to-b from-dark-surface to-dark-bg"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`section-heading ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>Get In Touch</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className={`space-y-8 ${isVisible ? 'animate-slide-up delay-100' : 'opacity-0'}`}>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Let's Connect</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I'm always interested in discussing new opportunities, collaborations, or projects in data science,
                bioinformatics, and computational biology. Feel free to reach out!
              </p>
            </div>

            {/* Contact methods */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target={info.link.startsWith('http') ? '_blank' : '_self'}
                  rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                  className="card flex items-center space-x-4 hover:scale-105 transition-transform duration-300 cursor-pointer"
                  onClick={(e) => {
                    if (info.action === 'modal') {
                      e.preventDefault();
                      setIsModalOpen(true);
                    }
                  }}
                >
                  <div className="flex-shrink-0">{info.icon}</div>
                  <div>
                    <p className="text-sm text-gray-400">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Background logo */}
            <div className="hidden md:block mt-8">
              <img
                src="/portfolio_logo.jpeg"
                alt="Logo"
                className="w-48 h-48 object-contain opacity-20 mx-auto animate-float"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className={`${isVisible ? 'animate-slide-up delay-200' : 'opacity-0'}`}>
            <form onSubmit={handleSubmit} className="card space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-surface border border-gray-700 rounded-lg text-white
                           focus:outline-none focus:border-primary-cyan focus:ring-2 focus:ring-primary-cyan/20
                           transition-all duration-300"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-dark-surface border border-gray-700 rounded-lg text-white
                           focus:outline-none focus:border-primary-cyan focus:ring-2 focus:ring-primary-cyan/20
                           transition-all duration-300"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  className="w-full px-4 py-3 bg-dark-surface border border-gray-700 rounded-lg text-white
                           focus:outline-none focus:border-primary-cyan focus:ring-2 focus:ring-primary-cyan/20
                           transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or inquiry..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <FaPaperPlane />
                <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              </button>

              {formStatus && (
                <div
                  className={`text-center p-3 rounded-lg ${formStatus.includes('received')
                    ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                    : 'bg-red-500/20 text-red-400 border border-red-500/50'
                    }`}
                >
                  {formStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Email Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-dark-surface border border-gray-700 rounded-xl p-8 shadow-2xl">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors text-xl"
            >
              ✕
            </button>
            <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="modal-name" className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                <input type="text" id="modal-name" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 bg-dark-bg border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary-cyan focus:ring-2 focus:ring-primary-cyan/20 transition-all duration-300" placeholder="John Doe" required />
              </div>
              <div>
                <label htmlFor="modal-email" className="block text-sm font-medium text-gray-300 mb-2">Your Email</label>
                <input type="email" id="modal-email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-dark-bg border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary-cyan focus:ring-2 focus:ring-primary-cyan/20 transition-all duration-300" placeholder="john@example.com" required />
              </div>
              <div>
                <label htmlFor="modal-message" className="block text-sm font-medium text-gray-300 mb-2">Your Message</label>
                <textarea id="modal-message" name="message" value={formData.message} onChange={handleChange} rows="5" className="w-full px-4 py-3 bg-dark-bg border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary-cyan focus:ring-2 focus:ring-primary-cyan/20 transition-all duration-300 resize-none" placeholder="Tell me about your project or inquiry..." required />
              </div>
              <button type="submit" disabled={isSending} className="btn-primary w-full flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed">
                <FaPaperPlane />
                <span>{isSending ? 'Sending...' : 'Send Message'}</span>
              </button>
              {formStatus && (
                <div className={`text-center p-3 rounded-lg ${formStatus.includes('received') ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 'bg-red-500/20 text-red-400 border border-red-500/50'}`}>
                  {formStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  )
}

export default Contact
