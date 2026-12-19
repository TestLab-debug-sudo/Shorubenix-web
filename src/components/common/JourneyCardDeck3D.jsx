import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiChevronLeft, FiChevronRight, FiPlay, FiPause, FiCheckCircle } from 'react-icons/fi'

/**
 * JourneyCardDeck3D
 * Innovative 3D stacked card deck + vertical energy timeline rail.
 * Cards sit in true 3D perspective depth and swap smoothly on click or auto-play.
 */
export default function JourneyCardDeck3D({ milestones = [] }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay || milestones.length === 0) return undefined
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % milestones.length)
    }, 3600)
    return () => clearInterval(timer)
  }, [autoPlay, milestones.length])

  if (!milestones.length) return null

  const total = milestones.length
  const goNext = () => setActiveIdx((prev) => (prev + 1) % total)
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + total) % total)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Left: Interactive 6-Node Vertical Energy Rail */}
      <div className="lg:col-span-5 relative pl-6 sm:pl-8">
        {/* Track Line */}
        <div className="absolute left-2.5 top-3 bottom-3 w-1 rounded-full bg-slate-200 overflow-hidden">
          <motion.div
            className="w-full rounded-full"
            style={{ background: 'linear-gradient(180deg, #0284C7, #059669, #7C3AED, #D97706)' }}
            animate={{ height: `${((activeIdx + 1) / total) * 100}%` }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        <div className="space-y-2.5">
          {milestones.map((m, idx) => {
            const isActive = idx === activeIdx
            return (
              <button
                key={m.year}
                type="button"
                onClick={() => {
                  setActiveIdx(idx)
                  setAutoPlay(false)
                }}
                className={`relative w-full text-left px-4 py-3 rounded-2xl border transition-all duration-300 flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-white border-slate-300 shadow-lg scale-[1.02]'
                    : 'bg-slate-50/70 border-transparent hover:bg-white hover:border-slate-200'
                }`}
              >
                {/* Node Dot on Rail */}
                <span
                  className="absolute -left-[25px] w-4 h-4 rounded-full border-2 border-white shadow-sm transition-transform duration-300"
                  style={{
                    backgroundColor: idx <= activeIdx ? m.accent : '#CBD5E1',
                    transform: isActive ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
                <div>
                  <span
                    className="text-[11px] font-extrabold uppercase tracking-wider"
                    style={{ color: m.accent }}
                  >
                    {m.year}
                  </span>
                  <p className={`text-sm font-bold font-afacad ${isActive ? 'text-[#0B1F4B]' : 'text-slate-600'}`}>
                    {m.label}
                  </p>
                </div>
                <span
                  className="px-2.5 py-1 rounded-full text-[10px] font-bold"
                  style={{
                    backgroundColor: isActive ? `${m.accent}18` : '#E2E8F0',
                    color: isActive ? m.accent : '#475569',
                  }}
                >
                  {m.metric}
                </span>
              </button>
            )
          })}
        </div>

        {/* Deck Controls */}
        <div className="flex items-center gap-2.5 mt-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous milestone"
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#0B1F4B] text-[#0B1F4B] flex items-center justify-center shadow-sm transition-colors"
          >
            <FiChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next milestone"
            className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-[#0B1F4B] text-[#0B1F4B] flex items-center justify-center shadow-sm transition-colors"
          >
            <FiChevronRight size={18} />
          </button>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0B1F4B] transition-colors"
          >
            {autoPlay ? <><FiPause size={13} /> Auto-Cycling</> : <><FiPlay size={13} /> Play Deck</>}
          </button>
        </div>
      </div>

      {/* Right: 3D Perspective Stacked Card Deck */}
      <div
        className="lg:col-span-7 relative h-[360px] sm:h-[380px] flex items-center justify-center select-none"
        style={{ perspective: 1300 }}
      >
        {milestones.map((m, idx) => {
          const offset = (idx - activeIdx + total) % total
          const isFront = offset === 0
          const visibleDepth = Math.min(offset, 4)

          return (
            <motion.div
              key={m.year}
              onClick={goNext}
              initial={false}
              animate={{
                y: visibleDepth * 14,
                x: visibleDepth * 16,
                scale: 1 - visibleDepth * 0.055,
                rotateZ: visibleDepth * 1.4,
                rotateY: isFront ? 0 : -4,
                opacity: offset > 3 ? 0 : 1 - visibleDepth * 0.16,
                zIndex: total - offset,
              }}
              whileHover={isFront ? { y: -6, scale: 1.01 } : undefined}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="absolute w-full max-w-[460px] rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden cursor-pointer"
              style={{
                transformStyle: 'preserve-3d',
                pointerEvents: isFront ? 'auto' : 'none',
              }}
            >
              {/* Top Gradient Header Band */}
              <div
                className="px-7 py-5 text-white flex items-center justify-between"
                style={{ background: `linear-gradient(135deg, #0B1F4B 0%, ${m.accent} 100%)` }}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest opacity-80">
                    Stage 0{idx + 1} • Shorubenix Journey
                  </span>
                  <h3 className="text-3xl font-extrabold font-afacad mt-0.5">{m.year}</h3>
                </div>
                <div className="px-3.5 py-1.5 rounded-xl bg-white/15 backdrop-blur-md border border-white/25 text-xs font-bold">
                  {m.metric}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 space-y-4">
                <h4 className="text-2xl font-bold font-afacad text-[#0B1F4B]">
                  {m.label}
                </h4>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {m.desc}
                </p>
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5" style={{ color: m.accent }}>
                    <FiCheckCircle /> Verified Milestone
                  </span>
                  <span className="text-slate-400">Click card to swap →</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
