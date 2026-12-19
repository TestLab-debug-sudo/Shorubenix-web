import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHome, FiInfo, FiGrid, FiFolder, FiSend, FiMoreVertical } from 'react-icons/fi'

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: FiHome, match: (p) => p === '/' },
  { to: '/about', label: 'About', icon: FiInfo, match: (p) => p.startsWith('/about') },
  { to: '/services', label: 'Services', icon: FiGrid, match: (p) => p.startsWith('/services') },
  { to: '/projects', label: 'Projects', icon: FiFolder, match: (p) => p.startsWith('/projects') },
  { to: '/contact', label: 'Contact', icon: FiSend, match: (p) => p.startsWith('/contact') },
]

/**
 * FloatingNotchNav
 * Mobile curved-notch bottom dock: Home → About → Services → Projects → Contact → More.
 * Active route icon lifts up inside a glowing circular bubble with smooth spring motion.
 */
export default function FloatingNotchNav() {
  const { pathname } = useLocation()

  const handleOpenMore = () => {
    window.dispatchEvent(new CustomEvent('shorubenix:toggle-mobile-menu'))
  }

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[900] md:hidden w-[calc(100%-16px)] max-w-[460px]"
    >
      <div className="relative bg-white/95 backdrop-blur-xl rounded-[26px] border border-slate-200/90 shadow-[0_14px_38px_rgba(15,23,42,0.14)] px-1.5 pt-2 pb-2 flex items-end justify-around">
        {NAV_ITEMS.map(({ to, label, icon: Icon, match }) => {
          const isActive = match(pathname)
          return (
            <Link
              key={to}
              to={to}
              className="relative flex flex-col items-center justify-end flex-1 min-w-0 py-1 group"
            >
              <div className="relative h-7 flex items-center justify-center">
                {isActive ? (
                  <motion.span
                    layoutId="notch-active-bubble"
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="absolute -top-6 w-11 h-11 rounded-full bg-white border border-slate-200 shadow-[0_10px_24px_rgba(11,31,75,0.16)] flex items-center justify-center"
                  >
                    <span
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white shadow-inner"
                      style={{ background: 'linear-gradient(135deg, #0B1F4B 0%, #059669 55%, #7C3AED 100%)' }}
                    >
                      <Icon size={16} />
                    </span>
                  </motion.span>
                ) : (
                  <Icon
                    size={19}
                    className="text-slate-600 group-hover:text-[#0B1F4B] transition-colors"
                  />
                )}
              </div>
              <span
                className={`text-[9.5px] mt-1 tracking-tight transition-colors ${
                  isActive ? 'font-extrabold text-[#0B1F4B]' : 'font-medium text-slate-500'
                }`}
              >
                {label}
              </span>
            </Link>
          )
        })}

        {/* More Button — opens full mobile menu drawer */}
        <button
          type="button"
          onClick={handleOpenMore}
          className="relative flex flex-col items-center justify-end flex-1 min-w-0 py-1 group bg-transparent"
          aria-label="More menu options"
        >
          <div className="relative h-7 flex items-center justify-center">
            <FiMoreVertical size={19} className="text-slate-600 group-hover:text-[#0B1F4B] transition-colors" />
          </div>
          <span className="text-[9.5px] mt-1 font-medium text-slate-500 group-hover:text-[#0B1F4B]">
            More
          </span>
        </button>
      </div>
    </nav>
  )
}
