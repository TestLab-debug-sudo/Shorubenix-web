import { useEffect, useRef, useState, Suspense } from 'react'
import { motion } from 'framer-motion'

/**
 * Lazy3DWrapper
 * Mounts heavy Three.js / WebGL components only when they enter (or approach) the viewport
 * so multiple 3D animations run smoothly at 60fps with zero initial page lag.
 */
export default function Lazy3DWrapper({
  children,
  minHeight = '420px',
  className = '',
  rootMargin = '220px',
}) {
  const containerRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [rootMargin])

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={`gpu-layer w-full ${className}`}
      style={{ minHeight }}
    >
      {isVisible ? (
        <Suspense
          fallback={
            <div
              className="w-full h-full flex items-center justify-center rounded-3xl enterprise-glass"
              style={{ minHeight }}
            >
              <div className="w-8 h-8 rounded-full border-2 border-[#38BDF8]/30 border-t-[#38BDF8] animate-spin" />
            </div>
          }
        >
          {children}
        </Suspense>
      ) : (
        <div
          className="w-full h-full rounded-3xl bg-[#0B1220]/40 border border-slate-800/40"
          style={{ minHeight }}
        />
      )}
    </motion.div>
  )
}
