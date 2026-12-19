import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiCode, FiBookOpen, FiAward,
  FiLayers, FiGlobe, FiBriefcase,
  FiArrowRight, FiCheckCircle, FiTrendingUp, FiServer,
  FiShield, FiZap, FiUsers
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { COMMERCIAL_SERVICES, ACADEMIC_SERVICES } from '../data/services'
import { useSiteData } from '../context/SiteDataContext'
import { COMPANY_INFO } from '../data/company'
import AnimatedLogoMark from '../components/common/AnimatedLogoMark'
import BlurText from '../components/BlurText'
import AnimatedContent from '../components/AnimatedContent'
import SplitText from '../components/SplitText'
import Badge from '../components/common/Badge'
import './Services.css'

const iconMap = {
  'Software Development': <FiCode size={24} />,
  'Web & Mobile App Design': <FiGlobe size={24} />,
  'Digital Marketing Services': <FiTrendingUp size={24} />,
  'Cloud Solutions & Hosting': <FiServer size={24} />,
  'IT Consulting & Architecture': <FiLayers size={24} />,
  'AI Engineering & Automation': <FiZap size={24} />,
  'Final Year CSE/IT/AI Projects': <FiAward size={24} />,
  'Internships & Live Training': <FiBriefcase size={24} />,
  'IEEE Papers & R&D Publications': <FiBookOpen size={24} />,
}

const TABS = [
  { id: 'all', label: 'All Services', gradient: 'linear-gradient(135deg, #0B1F4B, #0284C7)' },
  { id: 'business', label: 'Business & Global Clients', gradient: 'linear-gradient(135deg, #059669, #0D9488)' },
  { id: 'students', label: 'Students, Internships & IEEE', gradient: 'linear-gradient(135deg, #6D28D9, #7C3AED)' },
]

const PILLARS = [
  {
    icon: <FiZap size={22} />,
    title: 'Fast, Modern Delivery',
    desc: 'Agile sprint execution with weekly demos, clean code reviews, and zero-downtime deployment.',
    accent: '#0284C7',
  },
  {
    icon: <FiShield size={22} />,
    title: 'Enterprise Security',
    desc: 'OWASP-aligned coding practices, HTTPS/SSL hardening, and strict confidentiality for client & student IP.',
    accent: '#059669',
  },
  {
    icon: <FiUsers size={22} />,
    title: 'Dedicated Mentorship',
    desc: 'Direct access to senior engineers for architecture planning, viva coaching, and live training.',
    accent: '#7C3AED',
  },
]

export default function Services() {
  const { siteData } = useSiteData()
  const commercialList = siteData.commercialServices || COMMERCIAL_SERVICES
  const academicList = siteData.academicServices || ACADEMIC_SERVICES
  const [activeTab, setActiveTab] = useState('all')
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const target = hash.replace('#', '').toLowerCase()
    const inAcademic = ACADEMIC_SERVICES.some(
      (s) => s.id === target || s.anchors?.includes(target)
    )
    if (inAcademic) {
      setActiveTab('students')
    } else if (
      COMMERCIAL_SERVICES.some((s) => s.id === target || s.anchors?.includes(target))
    ) {
      setActiveTab('business')
    }

    const timer = setTimeout(() => {
      const el = document.getElementById(target) || document.getElementById(`service-${target}`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 150)

    return () => clearTimeout(timer)
  }, [hash])

  const getWhatsAppLink = (serviceTitle) => {
    const text = encodeURIComponent(
      `Hi Shorubenix Info Technology, I am interested in your service: "${serviceTitle}". Please provide details and pricing!`
    )
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`
  }

  const showBusiness = activeTab === 'all' || activeTab === 'business'
  const showStudents = activeTab === 'all' || activeTab === 'students'

  const renderCard = (service, idx, accentHex) => (
    <motion.div
      key={service.id}
      id={service.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.42, delay: Math.min(idx * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6 }}
      className="h-full relative"
    >
      {service.anchors?.map((anchor) => (
        <span key={anchor} id={anchor} className="absolute -top-28 left-0 pointer-events-none" />
      ))}

      <div
        className="h-full rounded-2xl bg-white border border-slate-200/90 p-7 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
        style={{ borderTop: `4px solid ${accentHex}` }}
      >
        <div>
          <div className="flex items-center justify-between mb-5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                backgroundColor: `${accentHex}14`,
                color: accentHex,
              }}
            >
              {iconMap[service.title] || <FiCode size={24} />}
            </div>
            <Badge color={service.badgeColor}>{service.badge}</Badge>
          </div>
          <h3 className="text-xl font-bold text-[#0B1F4B] font-afacad mb-2.5">
            {service.title}
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed mb-5">
            {service.desc}
          </p>
          <ul className="space-y-2 mb-6">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-xs font-medium text-slate-700">
                <FiCheckCircle style={{ color: accentHex }} className="flex-shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex gap-3 pt-4 border-t border-slate-100 mt-auto">
          <Link
            to={`/services/${service.anchors?.[0] || service.id}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-white text-xs font-semibold transition-all shadow-sm hover:opacity-95"
            style={{ background: `linear-gradient(135deg, #0B1F4B, ${accentHex})` }}
          >
            View Details <FiArrowRight />
          </Link>
          <a
            href={getWhatsAppLink(service.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors shadow-sm"
          >
            <FaWhatsapp size={15} /> Inquiry
          </a>
        </div>
      </div>
    </motion.div>
  )

  return (
    <div className="services-page bg-white min-h-screen pt-28 pb-20">
      {/* Unified White Hero */}
      <section className="py-12 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <div className="app-container text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="flex justify-center mb-5"
          >
            <AnimatedLogoMark size={64} />
          </motion.div>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-sky-50 text-[#0B1F4B] border border-sky-200 mb-4">
            Enterprise IT &amp; Academic Excellence
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-afacad text-[#0B1F4B] mb-4">
            <BlurText
              text="Solutions for Businesses & Students"
              delay={55}
              animateBy="words"
              trigger="load"
              className="justify-center"
            />
          </h1>
          <p className="text-slate-600 text-base leading-relaxed mb-8">
            Scalable software, websites, cloud, and AI for international clients and shop owners — alongside final-year projects, internships, and IEEE research publications for students.
          </p>

          {/* Dual-Track Interactive Filter Tabs */}
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'text-white shadow-md'
                      : 'text-slate-600 hover:text-[#0B1F4B]'
                  }`}
                  style={isActive ? { background: tab.gradient } : undefined}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Services Grids */}
      <section className="py-16 bg-white">
        <div className="app-container space-y-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28 }}
              className="space-y-16"
            >
              {showBusiness && (
                <div>
                  <div className="text-center mb-10">
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
                      For Companies, Startups &amp; Shop Owners
                    </span>
                    <SplitText
                      text="Commercial IT Solutions"
                      tag="h2"
                      splitType="words"
                      effect="wave"
                      duration={0.65}
                      delay={45}
                      className="text-3xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {commercialList.map((srv, idx) =>
                      renderCard(srv, idx, srv.badgeColor || '#059669')
                    )}
                  </div>
                </div>
              )}

              {showStudents && (
                <div>
                  <div className="text-center mb-10">
                    <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
                      For Engineering Students &amp; Scholars
                    </span>
                    <SplitText
                      text="Final Year Projects, Internships & IEEE R&D"
                      tag="h2"
                      splitType="words"
                      effect="wave"
                      duration={0.65}
                      delay={45}
                      className="text-3xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                    {academicList.map((srv, idx) =>
                      renderCard(srv, idx, srv.badgeColor || '#7C3AED')
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Clean White Enterprise Pillars (replaces jarring black neon pentagon canvas) */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/70">
        <div className="app-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              Why Shorubenix
            </span>
            <h2 className="text-3xl font-bold font-afacad text-[#0B1F4B] mt-1">
              Engineered for Reliability &amp; Growth
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PILLARS.map((pillar, idx) => (
              <AnimatedContent
                key={pillar.title}
                distance={30}
                duration={0.65}
                delay={idx * 0.08}
              >
                <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-all h-full">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${pillar.accent}14`, color: pillar.accent }}
                  >
                    {pillar.icon}
                  </div>
                  <h3 className="text-lg font-bold font-afacad text-[#0B1F4B] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Centered CTA */}
      <section className="py-16 bg-white">
        <div className="app-container">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B1F4B] via-[#0284C7] to-[#059669] p-[2px] shadow-lg">
            <div className="rounded-3xl bg-white p-10 sm:p-14 text-center flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mb-3 text-center">
                Ready to Build Your Next Project?
              </h2>
              <p className="text-slate-600 max-w-xl mx-auto text-sm sm:text-base mb-8 text-center">
                Whether you need a custom business website, enterprise software, final-year project, internship, or IEEE paper — talk directly with our lead engineers.
              </p>
              <div className="flex justify-center items-center gap-4 flex-wrap">
                <a
                  href={getWhatsAppLink('Custom Requirement')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-7 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition-colors shadow-md"
                >
                  <FaWhatsapp size={18} /> Chat with Lead Developer
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 py-3 px-7 rounded-xl text-white text-sm font-bold transition-all shadow-md hover:opacity-95"
                  style={{ background: 'linear-gradient(135deg, #0B1F4B, #0284C7)' }}
                >
                  Request Custom Quote <FiArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
