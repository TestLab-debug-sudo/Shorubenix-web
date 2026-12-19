import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX, HiChevronDown } from 'react-icons/hi'
import { FiSun, FiMoon, FiClock, FiArrowRight, FiMail } from 'react-icons/fi'
import { FaWhatsapp, FaTelegramPlane } from 'react-icons/fa'
import { useTheme } from '../../hooks/useTheme'
import { useSiteData } from '../../context/SiteDataContext'
import { COMPANY_INFO } from '../../data/company'
import AnimatedLogoMark from '../common/AnimatedLogoMark'
import './Navbar.css'

// Bullet Icon Component
const BulletIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="bullet-icon" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.8267 7.32816L7.02968 13.1258C6.93973 13.2157 6.81741 13.2665 6.69004 13.2665H0.481356C0.0534622 13.2665 -0.161006 12.7493 0.141718 12.4471C1.91467 10.6724 5.95273 6.63273 5.95273 6.63273C5.95273 6.63273 1.91413 2.59409 0.141718 0.819449C-0.161042 0.517264 0.0534622 0 0.481356 0H6.69008C6.81744 0 6.93977 0.0508376 7.02972 0.140748L9.66069 2.77172L12.8268 5.93726C13.2105 6.32159 13.2105 6.94384 12.8267 7.32816Z" fill="#21B6FF" />
    <path d="M9.19592 7.32816L3.39886 13.1258C3.30892 13.2157 3.18659 13.2665 3.05922 13.2665H0.481356C0.0534622 13.2665 -0.161006 12.7493 0.141718 12.4471C1.91467 10.6724 5.95273 6.63273 5.95273 6.63273C5.95273 6.63273 1.91413 2.59409 0.141718 0.819449C-0.161042 0.517264 0.0534622 0 0.481356 0H3.05926C3.18662 0 3.30895 0.0508376 3.3989 0.140748L9.19595 5.93723C9.57967 6.32159 9.57967 6.94384 9.19592 7.32816Z" fill="#38BDF8" />
    <path d="M9.19594 7.32812L3.39888 13.1257C3.30894 13.2157 3.18661 13.2665 3.05925 13.2665H1.54883C1.67619 13.2665 1.79852 13.2157 1.88847 13.1257L7.85311 7.16054C8.23686 6.77621 8.23686 6.4891 7.85311 0.140748C1.79852 0.0508016 1.67619 0 1.54883 0H3.05925C3.18661 0 3.30894 0.0508376 3.39888 0.140748L9.19594 5.93723C9.57969 6.32155 9.57969 6.9438 9.19594 7.32812Z" fill="#00F5D4" />
  </svg>
)

const serviceCategories = [
  {
    id: 'web',
    name: 'Web Development',
    links: [
      { name: 'Web Design & Development', path: '/services/web' },
      { name: 'Web Application Development', path: '/services/webapp' },
      { name: 'Progressive Web Apps (PWA)', path: '/services/pwa' },
      { name: 'E-Commerce Solutions', path: '/services/ecommerce' },
      { name: 'Serverless Microservices', path: '/services/serverless' }
    ]
  },
  {
    id: 'app',
    name: 'App Development',
    links: [
      { name: 'iOS App Development', path: '/services/ios' },
      { name: 'Android App Development', path: '/services/android' },
      { name: 'Flutter Cross-Platform', path: '/services/flutter' },
      { name: 'React Native Apps', path: '/services/reactnative' },
      { name: 'AR/VR Spatial Mobile Apps', path: '/services/arvr' }
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise Solutions',
    links: [
      { name: 'Custom ERP Systems', path: '/services/erp' },
      { name: 'CRM & HRMS Automation', path: '/services/crm' },
      { name: 'Cloud Migration & Ops', path: '/services/cloud' },
      { name: 'Microservices & API Architecture', path: '/services/api' },
      { name: 'Quantum Cloud & Cyber Security', path: '/services/cybersecurity' }
    ]
  },
  {
    id: 'ai',
    name: 'AI & Data Solutions',
    links: [
      { name: 'AI Models & Generative AI', path: '/services/ai' },
      { name: 'Predictive Analytics', path: '/services/analytics' },
      { name: 'Data Engineering & Pipelines', path: '/services/data' },
      { name: 'Machine Learning Pipelines', path: '/services/ml' },
      { name: 'Autonomous AI Agents', path: '/services/ai-agents' }
    ]
  },
  {
    id: 'blockchain',
    name: 'Blockchain & Web3',
    links: [
      { name: 'Smart Contract Development', path: '/services/smartcontracts' },
      { name: 'DeFi & Exchange Platforms', path: '/services/crypto' },
      { name: 'Tokenomics & NFT Platforms', path: '/services/web3' },
      { name: 'Metaverse DApp Ecosystems', path: '/services/metaverse' }
    ]
  },
  {
    id: 'students',
    name: 'Students & Internships',
    links: [
      { name: 'Final Year CSE/IT/AI Projects', path: '/services/final-year-projects' },
      { name: 'Internships & Live Training', path: '/services/internships-training' },
      { name: 'IEEE Papers & R&D Publications', path: '/services/academic-research-pub' },
      { name: 'Verify Course / Internship Certificate', path: '/verify' }
    ]
  }
]

const industryCategories = [
  {
    id: 'fintech',
    name: 'Fintech & Banking',
    links: [
      { name: 'Fintech Software', isComingSoon: true },
      { name: 'Digital Banking Platforms', isComingSoon: true },
      { name: 'E-Wallet Applications', isComingSoon: true },
      { name: 'Payment Gateway Integration', isComingSoon: true }
    ]
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Pharma',
    links: [
      { name: 'Telemedicine Apps', isComingSoon: true },
      { name: 'Hospital Management (EHR)', isComingSoon: true },
      { name: 'Health Analytics & AI', isComingSoon: true },
      { name: 'Medical Telemetry Hubs', isComingSoon: true }
    ]
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    links: [
      { name: 'Fleet Management Software', isComingSoon: true },
      { name: 'Warehouse Automation', isComingSoon: true },
      { name: 'Supply Chain Tracking', isComingSoon: true }
    ]
  },
  {
    id: 'retail',
    name: 'E-Commerce & Retail',
    links: [
      { name: 'Multi-Vendor Marketplace', isComingSoon: true },
      { name: 'POS & Inventory Systems', isComingSoon: true },
      { name: 'Omnichannel Platforms', isComingSoon: true }
    ]
  }
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeServiceTab, setActiveServiceTab] = useState('web')
  const [activeIndustryTab, setActiveIndustryTab] = useState('fintech')
  const [mobileAccordion, setMobileAccordion] = useState(null)
  const [comingSoonModalItem, setComingSoonModalItem] = useState(null)

  const { theme, toggleTheme } = useTheme()
  const { siteData } = useSiteData()
  const liveIndustries = siteData.industries || industryCategories
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onToggleMore = () => setMobileOpen((prev) => !prev)
    window.addEventListener('shorubenix:toggle-mobile-menu', onToggleMore)
    return () => window.removeEventListener('shorubenix:toggle-mobile-menu', onToggleMore)
  }, [])

  useEffect(() => {
    document.body.style.overflow = ''
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        closeMobile()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const toggleMobile = () => {
    setMobileOpen((prev) => {
      const next = !prev
      document.body.style.overflow = next ? 'hidden' : ''
      return next
    })
  }

  const closeMobile = () => {
    setMobileOpen(false)
    document.body.style.overflow = ''
  }

  const toggleAccordion = (key) => {
    setMobileAccordion(mobileAccordion === key ? null : key)
  }

  const handleSubItemClick = (e, link) => {
    if (link.isComingSoon) {
      e.preventDefault()
      e.stopPropagation()
      setComingSoonModalItem(link.name)
      if (mobileOpen) closeMobile()
    } else if (link.path) {
      closeMobile()
      navigate(link.path)
    }
  }

  const activeServiceGroup = serviceCategories.find((cat) => cat.id === activeServiceTab) || serviceCategories[0]
  const activeIndustryGroup = liveIndustries.find((cat) => cat.id === activeIndustryTab) || liveIndustries[0]

  return (
    <>
      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`} role="banner">
        <div className="app-container navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo flex items-center gap-3" aria-label="Shorubenix Home" onClick={closeMobile}>
            <AnimatedLogoMark size={42} />
            <div className="navbar__logo-text-group flex flex-col">
              <span className="navbar__logo-brand gold-gradient-text text-xl font-bold font-afacad leading-none mb-0.5">Shorubenix</span>
              <span className="text-[9px] text-emerald-600 tracking-widest font-extrabold uppercase font-sansation">CODE • SOLVE • DELIVER</span>
            </div>
          </Link>

          {/* Desktop Navigation Links & Mega Menus */}
          <nav className="navbar__links" aria-label="Main navigation">
            <NavLink to="/" end className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
              Home
            </NavLink>

            <NavLink to="/about" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
              About Us
            </NavLink>

            {/* Services Mega Dropdown */}
            <div className="navbar__menu-group">
              <button className="navbar__link navbar__link--dropdown" onClick={() => navigate('/services')}>
                Services <HiChevronDown className="dropdown-arrow" />
              </button>
              <div className="navbar__mega-menu tech_box_gradient">
                <div className="mega-menu__header flex justify-between items-center">
                  <span className="mega-menu__title gold-gradient-text">Services We Offer</span>
                  <Link to="/services" className="text-xs text-amber-400 hover:underline font-semibold">View All Services →</Link>
                </div>
                <div className="mega-menu__body">
                  <div className="mega-menu__tabs">
                    {serviceCategories.map((cat) => (
                      <div
                        key={cat.id}
                        className={`mega-menu__tab${activeServiceTab === cat.id ? ' active' : ''}`}
                        onMouseEnter={() => setActiveServiceTab(cat.id)}
                        onClick={() => navigate('/services')}
                      >
                        {cat.name}
                      </div>
                    ))}
                  </div>
                  <div className="mega-menu__content">
                    <div className="mega-menu__grid">
                      {activeServiceGroup.links.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.path || '#'}
                          onClick={(e) => handleSubItemClick(e, link)}
                          className={`mega-menu__link-item ${link.isComingSoon ? 'opacity-80 hover:opacity-100' : ''}`}
                        >
                          <BulletIcon />
                          <span className="flex items-center gap-2">
                            {link.name}
                            {link.isComingSoon && (
                              <span className="px-2 py-0.5 text-[9px] font-extrabold bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full uppercase tracking-wider">
                                Contact Now
                              </span>
                            )}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Industries Mega Dropdown */}
            <div className="navbar__menu-group">
              <button className="navbar__link navbar__link--dropdown" onClick={() => navigate('/services')}>
                Industries <HiChevronDown className="dropdown-arrow" />
              </button>
              <div className="navbar__mega-menu tech_box_gradient">
                <div className="mega-menu__body">
                  <div className="mega-menu__tabs">
                    {liveIndustries.map((cat) => (
                      <div
                        key={cat.id}
                        className={`mega-menu__tab${activeIndustryTab === cat.id ? ' active' : ''}`}
                        onMouseEnter={() => setActiveIndustryTab(cat.id)}
                        onClick={() => navigate('/services')}
                      >
                        {cat.name}
                      </div>
                    ))}
                  </div>
                  <div className="mega-menu__content">
                    <div className="mega-menu__grid">
                      {activeIndustryGroup.links.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.path || '#'}
                          onClick={(e) => handleSubItemClick(e, link)}
                          className={`mega-menu__link-item ${link.isComingSoon ? 'opacity-80 hover:opacity-100' : ''}`}
                        >
                          <BulletIcon />
                          <span className="flex items-center gap-2">
                            {link.name}
                            {link.isComingSoon && (
                              <span className="px-2 py-0.5 text-[9px] font-extrabold bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full uppercase tracking-wider">
                                Contact Now
                              </span>
                            )}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <NavLink to="/projects" className={({ isActive }) => `navbar__link${isActive ? ' navbar__link--active' : ''}`}>
              Projects
            </NavLink>

            {/* Join Us Dropdown */}
            <div className="navbar__menu-group">
              <button className="navbar__link navbar__link--dropdown">
                Join Us <HiChevronDown className="dropdown-arrow" />
              </button>
              <div className="navbar__simple-dropdown tech_box_gradient">
                <Link to="/about#partner" className="dropdown-item">
                  <BulletIcon /> Technology Partner Program
                </Link>
                <Link to="/careers" className="dropdown-item">
                  <BulletIcon /> Careers &amp; Hiring
                </Link>
                <Link to="/verify" className="dropdown-item">
                  <BulletIcon /> Student Certificate Verification
                </Link>
                <Link to="/admin" className="dropdown-item">
                  <BulletIcon /> Admin CMS Portal
                </Link>
              </div>
            </div>
          </nav>

          {/* Action Buttons */}
          <div className="navbar__actions">
            <Link to="/contact" className="bu_tn navbar__consultation-btn">
              Free Consultation
            </Link>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`navbar__backdrop${mobileOpen ? ' open' : ''}`} onClick={closeMobile} />
        <aside className={`navbar__mobile${mobileOpen ? ' open' : ''}`} aria-label="Mobile Menu">
          <div className="navbar__mobile-header">
            <Link to="/" className="navbar__logo flex items-center gap-2.5" onClick={closeMobile}>
              <AnimatedLogoMark size={36} />
              <div className="flex flex-col">
                <span className="navbar__logo-brand gold-gradient-text text-lg font-bold font-afacad leading-none">Shorubenix</span>
                <span className="text-[8px] text-emerald-600 font-extrabold uppercase font-sansation tracking-widest mt-0.5">CODE • SOLVE • DELIVER</span>
              </div>
            </Link>
            <button className="navbar__mobile-close p-2 rounded-lg bg-gray-900 border border-gray-800 text-gray-300 hover:text-white" onClick={closeMobile} aria-label="Close Mobile Navigation">
              <HiX size={20} />
            </button>
          </div>

          <nav className="navbar__mobile-links">
            <NavLink to="/" end className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`} onClick={closeMobile}>
              <span>Home</span>
            </NavLink>

            <NavLink to="/about" className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`} onClick={closeMobile}>
              <span>About Us</span>
            </NavLink>

            {/* Accordion: Services */}
            <div className="navbar__mobile-accordion">
              <button className="navbar__mobile-accordion-btn" onClick={() => toggleAccordion('services')}>
                <span>Services</span>
                <HiChevronDown className={`accordion-chevron${mobileAccordion === 'services' ? ' open' : ''}`} />
              </button>
              {mobileAccordion === 'services' && (
                <div className="navbar__mobile-sublist">
                  {serviceCategories.map((cat) => (
                    <div key={cat.id} className="mobile-subcat">
                      <span className="subcat-title">{cat.name}</span>
                      {cat.links.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.path || '#'}
                          className="mobile-sublink flex items-center justify-between"
                          onClick={(e) => handleSubItemClick(e, link)}
                        >
                          <span className="flex items-center gap-2"><BulletIcon /> {link.name}</span>
                          {link.isComingSoon && <span className="text-[9px] text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Contact Now</span>}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Accordion: Industries */}
            <div className="navbar__mobile-accordion">
              <button className="navbar__mobile-accordion-btn" onClick={() => toggleAccordion('industries')}>
                <span>Industries</span>
                <HiChevronDown className={`accordion-chevron${mobileAccordion === 'industries' ? ' open' : ''}`} />
              </button>
              {mobileAccordion === 'industries' && (
                <div className="navbar__mobile-sublist">
                  {liveIndustries.map((cat) => (
                    <div key={cat.id} className="mobile-subcat">
                      <span className="subcat-title">{cat.name}</span>
                      {cat.links.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.path || '#'}
                          className="mobile-sublink flex items-center justify-between"
                          onClick={(e) => handleSubItemClick(e, link)}
                        >
                          <span className="flex items-center gap-2"><BulletIcon /> {link.name}</span>
                          {link.isComingSoon && <span className="text-[9px] text-emerald-700 font-extrabold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">Contact Now</span>}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/projects" className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`} onClick={closeMobile}>
              <span>Projects</span>
            </NavLink>

            <NavLink to="/careers" className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`} onClick={closeMobile}>
              <span>Careers &amp; Hiring</span>
            </NavLink>

            <NavLink to="/verify" className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`} onClick={closeMobile}>
              <span>Student Certificate Verification</span>
            </NavLink>

            <NavLink to="/admin" className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`} onClick={closeMobile}>
              <span>Admin CMS Portal</span>
            </NavLink>

            <NavLink to="/contact" className={({ isActive }) => `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`} onClick={closeMobile}>
              <span>Contact Us</span>
            </NavLink>
          </nav>

          <div className="navbar__mobile-footer">
            <Link to="/contact" className="bu_tn w-full" onClick={closeMobile}>
              Free Consultation
            </Link>
          </div>
        </aside>
      </header>

      {/* 2026 "Coming Soon" R&D Pop-up Modal Banner */}
      <AnimatePresence>
        {comingSoonModalItem && (
          <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="nx-card-gradient max-w-md w-full p-1 rounded-3xl"
            >
              <div className="p-8 text-center rounded-3xl relative bg-white border border-slate-200 shadow-2xl">
                <button
                  onClick={() => setComingSoonModalItem(null)}
                  className="absolute top-4 right-4 text-slate-400 hover:text-[#0B1F4B] p-2 rounded-full hover:bg-slate-100 transition-colors"
                  aria-label="Close modal"
                >
                  <HiX size={22} />
                </button>

                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-4 text-2xl font-bold shadow-sm">
                  🚀
                </div>

                <span className="inline-block px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
                  Contact Now
                </span>

                <h3 className="text-2xl font-bold text-[#0B1F4B] font-afacad mb-2 mt-1">
                  {comingSoonModalItem}
                </h3>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                  Contact our engineering team directly on WhatsApp or Email for custom architecture, pricing, and instant project onboarding.
                </p>

                <div className="flex flex-col gap-3">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi Shorubenix! I would like to inquire about: ${comingSoonModalItem}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-xs font-bold shadow-md transition-colors"
                  >
                    <FaWhatsapp size={18} /> WhatsApp: +{COMPANY_INFO.whatsappNumber}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(`Inquiry: ${comingSoonModalItem}`)}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0B1F4B] text-xs font-bold transition-colors break-all"
                  >
                    <FiMail size={16} className="text-sky-600 flex-shrink-0" /> {COMPANY_INFO.email}
                  </a>
                  <button
                    onClick={() => setComingSoonModalItem(null)}
                    className="w-full py-2.5 text-xs font-semibold text-slate-500 hover:text-[#0B1F4B] transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
