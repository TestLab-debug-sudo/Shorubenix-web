import { Link } from 'react-router-dom'
import {
  FiMail, FiPhone, FiMapPin,
  FiTwitter, FiLinkedin, FiInstagram, FiArrowUp
} from 'react-icons/fi'
import { FaWhatsapp, FaTelegramPlane } from 'react-icons/fa'
import { COMPANY_INFO } from '../../data/company'
import AnimatedLogoMark from '../common/AnimatedLogoMark'
import './Footer.css'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/careers', label: 'Careers & Hiring' },
  { to: '/verify', label: 'Student Certificate Verification' },
  { to: '/admin', label: 'Admin Portal' },
  { to: '/contact', label: 'Contact Us' },
]

const servicesList = [
  { name: 'Web Design & Development', path: '/services/web' },
  { name: 'Mobile App Development', path: '/services/flutter' },
  { name: 'Enterprise ERP & Cloud', path: '/services/erp' },
  { name: 'AI & Data Solutions', path: '/services/ai' },
  { name: 'Final Year Projects', path: '/services/final-year-projects' },
  { name: 'Internships & Training', path: '/services/internships-training' },
]

const exploreList = [
  { name: 'E-Commerce Solutions', path: '/services/ecommerce' },
  { name: 'Progressive Web Apps', path: '/services/pwa' },
  { name: 'Cyber Security', path: '/services/cybersecurity' },
  { name: 'IEEE Papers & R&D', path: '/services/academic-research-pub' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__glow-bar" />

      <div className="app-container">
        {/* Top CTA Bar */}
        <div className="footer__top-cta">
          <div className="footer__top-content">
            <h3 className="text-2xl font-bold font-afacad text-[#0B1F4B]">
              Ready to Transform Your Digital Ecosystem?
            </h3>
            <p className="text-slate-600 text-sm">
              Partner with Shorubenix for scalable software, cloud infrastructure, final-year projects, and internships.
            </p>
          </div>
          <div className="footer__top-action">
            <Link to="/contact" className="bu_tn">
              Schedule Free Consultation
            </Link>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="footer__grid">
          {/* Column 1: Brand Info */}
          <div className="footer__brand-col">
            <Link to="/" className="footer__logo flex items-center gap-3 mb-2">
              <AnimatedLogoMark size={46} />
              <div className="flex flex-col text-left">
                <span className="gold-gradient-text font-bold text-2xl font-afacad leading-none mb-1">
                  Shorubenix
                </span>
                <span className="text-[10px] text-emerald-600 tracking-widest font-extrabold uppercase font-sansation">
                  CODE • SOLVE • DELIVER
                </span>
              </div>
            </Link>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Shorubenix Info Technology delivers end-to-end digital solutions, custom software engineering, web &amp; mobile apps, student projects, and internships.
            </p>

            {/* Social Hub Icons (GitHub removed) */}
            <div className="footer__socials">
              <a href="https://t.me/+918925518459" target="_blank" rel="noopener noreferrer" className="footer__social-btn" aria-label="Telegram">
                <FaTelegramPlane />
              </a>
              <a href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="footer__social-btn" aria-label="WhatsApp">
                <FaWhatsapp />
              </a>
              <a href="https://linkedin.com/company/shorubenix" target="_blank" rel="noopener noreferrer" className="footer__social-btn" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="https://instagram.com/shorubenix" target="_blank" rel="noopener noreferrer" className="footer__social-btn" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://twitter.com/shorubenix" target="_blank" rel="noopener noreferrer" className="footer__social-btn" aria-label="Twitter">
                <FiTwitter />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer__col">
            <h4 className="footer__title text-[#0B1F4B] font-bold">Company</h4>
            <ul className="footer__links">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="footer__link text-slate-600 hover:text-emerald-700">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="footer__col">
            <h4 className="footer__title text-[#0B1F4B] font-bold">Services</h4>
            <ul className="footer__links">
              {servicesList.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="footer__link text-slate-600 hover:text-emerald-700">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Explore & Touchpoints */}
          <div className="footer__col">
            <h4 className="footer__title text-[#0B1F4B] font-bold">Solutions &amp; Touchpoints</h4>
            <ul className="footer__links">
              {exploreList.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="footer__link text-slate-600 hover:text-emerald-700">{item.name}</Link>
                </li>
              ))}
            </ul>

            <div className="footer__contact-info mt-6 space-y-4 w-full">
              {/* Email */}
              <div className="contact-item flex items-center gap-3 w-full">
                <div className="w-9 h-9 rounded-full bg-sky-50 border border-sky-200 text-sky-700 flex-shrink-0 flex items-center justify-center">
                  <FiMail size={16} />
                </div>
                <div className="flex flex-col text-left min-w-0">
                  <span className="text-[10px] font-extrabold text-sky-700 tracking-wider uppercase">Email Us</span>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-xs sm:text-sm text-[#0B1F4B] font-semibold hover:text-emerald-700 transition-colors break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              {/* Phone numbers */}
              <div className="contact-item flex items-start gap-3 w-full">
                <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex-shrink-0 flex items-center justify-center mt-0.5">
                  <FiPhone size={16} />
                </div>
                <div className="flex flex-col gap-1.5 text-left w-full">
                  <span className="text-[10px] font-extrabold text-emerald-700 tracking-wider uppercase">Direct Lines</span>
                  <a
                    href={`tel:${COMPANY_INFO.phoneAdmin.replace(/\s+/g, '')}`}
                    className="text-[#0B1F4B] hover:text-emerald-700 transition-colors flex items-center gap-2 text-xs sm:text-sm font-semibold"
                  >
                    <span>{COMPANY_INFO.phoneAdmin}</span>
                    <span className="text-[9px] text-sky-700 font-bold bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-full uppercase">Admin</span>
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.phoneSupport.replace(/\s+/g, '')}`}
                    className="text-[#0B1F4B] hover:text-emerald-700 transition-colors flex items-center gap-2 text-xs sm:text-sm font-semibold"
                  >
                    <span>{COMPANY_INFO.phoneSupport}</span>
                    <span className="text-[9px] text-violet-700 font-bold bg-violet-50 border border-violet-200 px-2 py-0.5 rounded-full uppercase">Support</span>
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="contact-item flex items-center gap-3 w-full">
                <div className="w-9 h-9 rounded-full bg-violet-50 border border-violet-200 text-violet-700 flex-shrink-0 flex items-center justify-center">
                  <FiMapPin size={16} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-extrabold text-violet-700 tracking-wider uppercase">Location</span>
                  <span className="text-xs sm:text-sm text-[#0B1F4B] font-semibold">
                    Madurai, TN, India (Serving Global)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer__bottom">
          <p className="text-slate-600 text-xs font-medium">&copy; {year} Shorubenix Info Technology. All rights reserved.</p>
          <div className="footer__bottom-right">
            <span className="text-slate-500 text-xs">Designed with Tech Excellence &amp; Passion</span>
            <button onClick={scrollToTop} className="scroll-top-btn" aria-label="Back to top">
              <FiArrowUp />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
