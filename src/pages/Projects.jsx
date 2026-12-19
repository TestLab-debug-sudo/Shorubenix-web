import { useState, lazy } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiCode, FiX, FiCheckCircle, FiTerminal, FiLayers } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { PROJECTS_DATA, PROJECT_CATEGORIES as CATEGORIES } from '../data/projects'
import { useSiteData } from '../context/SiteDataContext'
import { COMPANY_INFO } from '../data/company'
import Lazy3DWrapper from '../components/common/Lazy3DWrapper'
import Tilt3DCard from '../components/common/Tilt3DCard'
import BlurText from '../components/BlurText'
import ShinyText from '../components/ShinyText'
import GlareHover from '../components/GlareHover'
import './Projects.css'

const FloatingTechUniverse3D = lazy(() => import('../components/common/FloatingTechUniverse3D'))

const CATEGORY_ACCENTS = {
  All: '#0B1F4B',
  'AI / ML': '#7C3AED',
  'Full Stack Web': '#0284C7',
  Blockchain: '#D97706',
  'Cloud & DevOps': '#059669',
  'IoT & Embedded': '#0D9488',
}

function getAccent(category) {
  return CATEGORY_ACCENTS[category] || '#059669'
}

export default function Projects() {
  const { siteData } = useSiteData()
  const allProjects = siteData.projects || PROJECTS_DATA
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = allProjects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const getWhatsAppLink = (projectTitle) => {
    const text = encodeURIComponent(
      `Hi Shorubenix Info Technology, I am interested in the IEEE/Industrial Project: "${projectTitle}". Please share full documentation and pricing details!`
    )
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`
  }

  return (
    <div className="projects-page page-enter bg-white min-h-screen pb-20">
      {/* Hero Header */}
      <section className="projects-hero bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100 mb-8">
        <div className="app-container flex flex-col items-center justify-center text-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center text-center max-w-3xl mx-auto w-full"
          >
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 mb-4">
              <ShinyText text="2026 Verified Catalog" color="#047857" shineColor="#34D399" speed={2.6} />
            </span>
            <h1 className="projects-hero__title font-afacad text-[#0B1F4B] text-4xl sm:text-5xl font-extrabold mt-1 text-center w-full">
              <BlurText
                text="IEEE & Enterprise Project Repository"
                delay={50}
                animateBy="words"
                trigger="load"
                className="justify-center"
              />
            </h1>
            <p className="projects-hero__sub text-slate-600 text-base max-w-2xl mx-auto mt-3 text-center w-full">
              Explore 100% original, Turnitin-verified research projects and production-ready web applications built with Next.js, Python, AI, and Blockchain.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Smooth Floating Tech Universe Strip */}
      <div className="app-container mb-8">
        <Lazy3DWrapper minHeight="90px">
          <FloatingTechUniverse3D />
        </Lazy3DWrapper>
      </div>

      {/* Filter Controls & Projects Grid */}
      <section className="py-4 bg-white">
        <div className="app-container">
          <div className="controls-bar">
            <div className="search-wrap">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by topic, keyword, or tech (e.g. Python, AI)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="tabs-wrap">
              {CATEGORIES.map((category) => {
                const isActive = selectedCategory === category
                const accent = getAccent(category)
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      isActive
                        ? '!text-white shadow-md'
                        : 'bg-white text-slate-600 hover:text-[#0B1F4B] border border-slate-200 hover:border-slate-300'
                    }`}
                    style={isActive ? { backgroundColor: accent } : undefined}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="empty-results text-center py-20 bg-slate-50 rounded-3xl border border-slate-200">
              <FiCode size={48} className="mx-auto text-slate-400 mb-4" />
              <h3 className="text-xl font-bold text-[#0B1F4B] mb-2">No Matching Projects Found</h3>
              <p className="text-slate-600 text-sm">Try tweaking your search query or switching categories.</p>
            </div>
          ) : (
            <motion.div layout className="projects-grid">
              <AnimatePresence>
                {filteredProjects.map((project, idx) => {
                  const accent = getAccent(project.category)
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                      className="h-full"
                    >
                      <Tilt3DCard maxTilt={5} className="h-full">
                        <GlareHover glareColor={accent} glareOpacity={0.12} borderRadius="20px" className="h-full">
                          <div
                            className="h-full rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                            style={{ borderTop: `4px solid ${accent}` }}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-4">
                                <span
                                  className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
                                  style={{ backgroundColor: `${accent}14`, color: accent }}
                                >
                                  {project.category}
                                </span>
                                <span className="text-xs text-slate-400 font-mono">ID: #{project.id}</span>
                              </div>
                              <h3 className="text-xl font-bold text-[#0B1F4B] font-afacad mb-2.5">
                                {project.title}
                              </h3>
                              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-5">
                                {project.desc}
                              </p>

                              <div className="flex flex-wrap gap-1.5 mb-6">
                                {project.tech.map((t) => (
                                  <span
                                    key={t}
                                    className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200 text-[#0B1F4B] text-[11px] font-semibold"
                                  >
                                    {t}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 mt-auto">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="py-2.5 px-3 rounded-xl border border-slate-300 hover:border-[#0B1F4B] hover:bg-slate-50 text-[#0B1F4B] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <FiTerminal size={14} /> View Code
                              </button>
                              <a
                                href={getWhatsAppLink(project.title)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                              >
                                <FaWhatsapp size={15} /> Request
                              </a>
                            </div>
                          </div>
                        </GlareHover>
                      </Tilt3DCard>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Project Details White Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl w-full p-8 rounded-3xl relative bg-white border border-slate-200 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 text-slate-500 hover:text-[#0B1F4B] p-2 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors"
                aria-label="Close modal"
              >
                <FiX size={20} />
              </button>

              <span
                className="text-xs font-bold uppercase tracking-wider block mb-2"
                style={{ color: getAccent(selectedProject.category) }}
              >
                {selectedProject.category}
              </span>
              <h3 className="text-2xl font-bold text-[#0B1F4B] font-afacad mb-4">
                {selectedProject.title}
              </h3>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-[#0B1F4B] mb-2 flex items-center gap-2">
                    <FiTerminal className="text-emerald-600" /> Architecture Overview
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
                    {selectedProject.desc}
                  </p>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[#0B1F4B] mb-2 flex items-center gap-2">
                    <FiLayers className="text-violet-600" /> Included Modules &amp; Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {(selectedProject.modules || [
                      'Complete 100% Working Code',
                      'Turnitin Plagiarism Report (<10%)',
                      'Viva-Voce Question Bank',
                      'PPT Milestone Slide Decks',
                    ]).map((mod, i) => (
                      <div key={i} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        <FiCheckCircle className="text-emerald-600 flex-shrink-0" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="py-2.5 px-5 rounded-xl border border-slate-200 text-slate-600 hover:text-[#0B1F4B] text-xs font-semibold"
                >
                  Close
                </button>
                <a
                  href={getWhatsAppLink(selectedProject.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-xs font-bold shadow-md transition-colors"
                >
                  <FaWhatsapp size={16} /> Request Complete Package
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
