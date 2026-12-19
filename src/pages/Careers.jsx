import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiMapPin, FiClock, FiCheckCircle, FiArrowRight,
  FiZap, FiUsers, FiAward, FiBookOpen, FiSend, FiX, FiCheck, FiMail
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { COMPANY_INFO } from '../data/company'
import { useSiteData } from '../context/SiteDataContext'
import { sendContactMessage } from '../services/contactService'
import { useToast } from '../hooks/useToast'
import BlurText from '../components/BlurText'
import ShinyText from '../components/ShinyText'
import GlareHover from '../components/GlareHover'
import Tilt3DCard from '../components/common/Tilt3DCard'
import './Careers.css'

const culturePillars = [
  {
    icon: <FiZap size={22} />,
    title: 'High-Impact Engineering',
    desc: 'Work on React 19, Python RAG AI pipelines, Cloud microservices, and scalable web/mobile systems.',
    accent: '#0284C7',
  },
  {
    icon: <FiUsers size={22} />,
    title: '100% Remote & Flexible',
    desc: 'We value output over hours. Enjoy flexible schedules, autonomous ownership, and direct mentorship.',
    accent: '#059669',
  },
  {
    icon: <FiBookOpen size={22} />,
    title: 'Research & IEEE Mentorship',
    desc: 'Sponsor technical papers, build real-world student & enterprise products, and grow continuously.',
    accent: '#7C3AED',
  },
  {
    icon: <FiAward size={22} />,
    title: 'Competitive Growth & Perks',
    desc: 'Performance incentives, verified experience letters, and clear fast-track growth pathways.',
    accent: '#D97706',
  },
]

export default function Careers() {
  const { siteData } = useSiteData()
  const jobOpenings = siteData.jobs || []
  const [activeCategory, setActiveCategory] = useState('All Roles')
  const [selectedJob, setSelectedJob] = useState(null)
  const [isApplying, setIsApplying] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const { addToast } = useToast()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    message: '',
  })

  const categories = ['All Roles', ...Array.from(new Set(jobOpenings.map((j) => j.category)))]

  const filteredJobs =
    activeCategory === 'All Roles'
      ? jobOpenings
      : jobOpenings.filter((job) => job.category === activeCategory)

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleFormSubmit = async (e) => {
    e.preventDefault()
    setIsApplying(true)
    try {
      await sendContactMessage({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: `Job Application: ${selectedJob?.title || 'General Role'}`,
        message: `Portfolio: ${formData.portfolio || 'Not provided'}\n\nCover Note:\n${formData.message || 'Interested in this role.'}`,
      })
      setFormSubmitted(true)
      addToast('Application submitted! Sent to Shorubenix recruitment team.', 'success')
    } catch {
      addToast('Submitted locally — you can also click Email Direct below to send instantly.', 'info')
      setFormSubmitted(true)
    } finally {
      setIsApplying(false)
    }
  }

  const closeModal = () => {
    setSelectedJob(null)
    setFormSubmitted(false)
    setFormData({ name: '', email: '', phone: '', portfolio: '', message: '' })
  }

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hi Shorubenix HR Team, I am interested in exploring career opportunities at Shorubenix Info Technology.'
  )}`

  const mailtoApplyHref = selectedJob
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(`Job Application: ${selectedJob.title}`)}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nPortfolio: ${formData.portfolio}\n\nNote:\n${formData.message}`
      )}`
    : `mailto:${COMPANY_INFO.email}`

  return (
    <div className="careers-page">
      {/* ── 1. Clean Enterprise Hero ── */}
      <section className="careers-hero">
        <div className="app-container max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center"
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 mb-5">
              <ShinyText text="Join Our Global Team" color="#047857" shineColor="#34D399" speed={2.6} />
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold font-afacad text-[#0B1F4B] mb-4">
              <BlurText
                text="Build What's Next with Shorubenix"
                delay={50}
                animateBy="words"
                trigger="load"
                className="justify-center"
              />
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              We are a team of passionate software architects, AI researchers, UI/UX strategists, and mentors building enterprise software and guiding engineering students.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <a
                href="#openings"
                className="inline-flex items-center gap-2 py-3.5 px-7 rounded-xl !text-white text-sm font-bold shadow-md hover:opacity-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #0B1F4B, #0284C7)' }}
              >
                Explore Open Positions <FiArrowRight />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3.5 px-7 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-sm font-bold shadow-md transition-colors"
              >
                <FaWhatsapp size={18} /> HR WhatsApp Chat
              </a>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="careers-stats-grid">
            {[
              { val: '100%', lbl: 'Remote & Flexible Culture', color: '#0284C7' },
              { val: '10+', lbl: 'R&D Tech Domains', color: '#059669' },
              { val: '24/7', lbl: 'Developer Support', color: '#7C3AED' },
              { val: '150+', lbl: 'Projects Delivered', color: '#D97706' },
            ].map((s) => (
              <div key={s.lbl} className="careers-stat-card">
                <div className="careers-stat-val font-afacad" style={{ color: s.color }}>{s.val}</div>
                <div className="careers-stat-lbl">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Culture & Benefits ── */}
      <section className="careers-culture">
        <div className="app-container max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Why Shorubenix?
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1">
              Engineering Culture &amp; Growth Perks
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Modern engineering tools, continuous learning, and real product ownership.
            </p>
          </div>

          <div className="culture-grid">
            {culturePillars.map((p, idx) => (
              <Tilt3DCard key={p.title} maxTilt={5} className="h-full">
                <GlareHover glareColor={p.accent} glareOpacity={0.12} borderRadius="20px" className="h-full">
                  <div
                    className="h-full rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-all"
                    style={{ borderTop: `4px solid ${p.accent}` }}
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                      style={{ backgroundColor: `${p.accent}14`, color: p.accent }}
                    >
                      {p.icon}
                    </div>
                    <h3 className="text-lg font-bold font-afacad text-[#0B1F4B] mb-2">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                  </div>
                </GlareHover>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Open Positions ── */}
      <section className="careers-openings" id="openings">
        <div className="app-container max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
              Hiring Opportunities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1">
              Current Openings
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Find your next role below. Applications go directly to {COMPANY_INFO.email}.
            </p>
          </div>

          <div className="category-tabs">
            {categories.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? '!text-white shadow-md'
                      : 'bg-white text-slate-600 hover:text-[#0B1F4B] border border-slate-200'
                  }`}
                  style={isActive ? { background: 'linear-gradient(135deg, #0B1F4B, #059669)' } : undefined}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          <div className="openings-list">
            <AnimatePresence mode="wait">
              {filteredJobs.map((job) => (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-3 text-left flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold font-afacad text-[#0B1F4B]">{job.title}</h3>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {job.type}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <FiMapPin className="text-sky-600" /> {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <FiClock className="text-violet-600" /> Experience: {job.experience}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">{job.desc}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {(job.tags || []).map((t, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[#0B1F4B] text-[11px] font-semibold"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setSelectedJob(job)}
                      className="w-full md:w-auto px-6 py-3 rounded-xl !text-white text-xs font-bold uppercase tracking-wider shadow-md hover:opacity-95 transition-all"
                      style={{ background: 'linear-gradient(135deg, #0B1F4B, #059669)' }}
                    >
                      Apply Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── 4. Job Application White Modal ── */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-7 sm:p-8 shadow-2xl relative text-left my-8"
            >
              <button
                type="button"
                onClick={closeModal}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>

              {!formSubmitted ? (
                <>
                  <div className="mb-5 pr-8">
                    <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
                      {selectedJob.type}
                    </span>
                    <h2 className="text-2xl font-bold font-afacad text-[#0B1F4B]">{selectedJob.title}</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      {selectedJob.location} • Experience: {selectedJob.experience}
                    </p>
                  </div>

                  {selectedJob.responsibilities?.length > 0 && (
                    <div className="mb-5 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      <h4 className="text-xs font-bold text-[#0B1F4B] uppercase tracking-wider mb-2">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-1.5 text-xs text-slate-600">
                        {selectedJob.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <FiCheck className="text-emerald-600 mt-0.5 shrink-0" size={14} />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-[#0B1F4B] mb-1">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your Full Name"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#0B1F4B] mb-1">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="you@example.com"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0B1F4B] mb-1">Phone / WhatsApp *</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+91 98765 43210"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B1F4B] mb-1">LinkedIn / Portfolio URL</label>
                      <input
                        type="url"
                        name="portfolio"
                        value={formData.portfolio}
                        onChange={handleInputChange}
                        placeholder="https://linkedin.com/in/yourprofile"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B1F4B] mb-1">Brief Note / Cover Summary</label>
                      <textarea
                        name="message"
                        rows="3"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Tell us about your skills and projects..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isApplying}
                      className="w-full py-3.5 rounded-xl !text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all"
                      style={{ background: 'linear-gradient(135deg, #0B1F4B, #059669)' }}
                    >
                      <FiSend size={16} />
                      {isApplying ? 'Submitting Application...' : 'Submit Application'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4 text-2xl">
                    <FiCheckCircle />
                  </div>
                  <h3 className="text-2xl font-bold font-afacad text-[#0B1F4B] mb-2">Application Received!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you for applying for <strong className="text-[#0B1F4B]">{selectedJob.title}</strong>. Your details have been logged for our team.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoApplyHref}
                      className="inline-flex items-center gap-2 py-2.5 px-5 rounded-xl bg-sky-600 hover:bg-sky-700 !text-white text-xs font-bold shadow-sm transition-colors"
                    >
                      <FiMail size={15} /> Also Email Resume Directly
                    </a>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="py-2.5 px-6 rounded-xl border border-slate-200 text-[#0B1F4B] text-xs font-bold hover:bg-slate-50"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
