import { motion } from 'framer-motion'
import { useSiteData } from '../../context/SiteDataContext'

/**
 * AnimatedLogoMark
 * Official Shorubenix Phoenix logo emblem with rotating Emerald-Violet-Amber orbital ring.
 * Reads live custom logo from SiteDataContext when no explicit src override is passed.
 */
export default function AnimatedLogoMark({
  src,
  alt = 'Shorubenix Info Technology',
  size = 46,
  showRing = true,
  className = '',
}) {
  const { siteData } = useSiteData()
  const activeSrc = src || siteData?.theme?.logoSrc || '/phoenix_logo.png'
  return (
    <motion.div
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: 'spring', stiffness: 320, damping: 20 }}
    >
      {showRing && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              'conic-gradient(from 0deg, #10B981, #8B5CF6, #F59E0B, #10B981)',
            padding: '2px',
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
      )}
      <div className="w-[84%] h-[84%] rounded-full bg-white flex items-center justify-center p-1 shadow-lg shadow-emerald-500/20 relative z-10 overflow-hidden">
        <motion.img
          src={activeSrc}
          alt={alt}
          className="w-full h-full object-contain"
          animate={{ y: [0, -1.5, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}
