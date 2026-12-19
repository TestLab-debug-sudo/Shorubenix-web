import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaQuoteLeft } from 'react-icons/fa'
import { FiAward, FiCpu, FiLayers } from 'react-icons/fi'
import Tilt3DCard from './Tilt3DCard'
import GlareHover from '../GlareHover'

/**
 * LeadershipShowcase
 * Unique interactive 3D executive spotlight for Founder & Co-Founder.
 * Combines a floating 3D portrait stage with editorial bio, skill chips, and quick-switch cards.
 */
export default function LeadershipShowcase({ founders = [] }) {
  const [activeIdx, setActiveIdx] = useState(0)

  if (!founders.length) return null

  const active = founders[activeIdx]
  const accent = activeIdx === 0 ? '#059669' : '#7C3AED'

  return (
    <div className="space-y-8">
      {/* Top Quick-Switch Leader Selector Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {founders.map((person, idx) => {
          const isSelected = idx === activeIdx
          const itemAccent = idx === 0 ? '#059669' : '#7C3AED'
          return (
            <button
              key={person.name}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all duration-300 ${
                isSelected
                  ? 'bg-white border-slate-300 shadow-lg scale-[1.02]'
                  : 'bg-slate-50 border-slate-200/80 hover:bg-white hover:border-slate-300 opacity-80 hover:opacity-100'
              }`}
              style={isSelected ? { borderLeft: `4px solid ${itemAccent}` } : undefined}
            >
              <img
                src={person.imageSrc}
                alt={person.name}
                className="w-12 h-12 rounded-full object-cover object-top border-2 flex-shrink-0"
                style={{ borderColor: isSelected ? itemAccent : '#CBD5E1' }}
              />
              <div className="min-w-0">
                <span
                  className="text-[10px] font-extrabold uppercase tracking-wider block"
                  style={{ color: itemAccent }}
                >
                  {person.role}
                </span>
                <p className="text-sm font-bold font-afacad text-[#0B1F4B] truncate">
                  {person.name}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {/* Main 3D Interactive Spotlight Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.name}
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.985 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <Tilt3DCard maxTilt={4}>
            <GlareHover glareColor={accent} glareOpacity={0.12} borderRadius="28px">
              <div className="rounded-[28px] bg-white border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                {/* Left 3D Portrait Stage */}
                <div
                  className="lg:col-span-5 p-8 sm:p-10 flex flex-col items-center justify-center relative overflow-hidden"
                  style={{
                    background: `linear-gradient(145deg, #F8FAFC 0%, ${accent}14 100%)`,
                  }}
                >
                  {/* Animated Orbital Halo */}
                  <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center mb-5">
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full"
                      style={{
                        background: `conic-gradient(from 0deg, ${accent}, #0284C7, #F59E0B, ${accent})`,
                        padding: '3px',
                        WebkitMask:
                          'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                      }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                    />
                    <div className="w-[90%] h-[90%] rounded-full overflow-hidden border-4 border-white shadow-2xl bg-slate-100">
                      <img
                        src={active.imageSrc}
                        alt={`${active.name} — ${active.role}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>

                  <span
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest bg-white border shadow-sm"
                    style={{ color: accent, borderColor: `${accent}40` }}
                  >
                    {activeIdx === 0 ? <FiAward size={13} /> : <FiLayers size={13} />}
                    {active.role}
                  </span>
                </div>

                {/* Right Editorial Bio & Vision Stage */}
                <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-center space-y-5">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                      Shorubenix Leadership • 0{activeIdx + 1}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-extrabold font-afacad text-[#0B1F4B] mt-1">
                      {active.name}
                    </h3>
                  </div>

                  {active.bio && (
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {active.bio}
                    </p>
                  )}

                  {active.skills?.length > 0 && (
                    <div>
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                        <FiCpu style={{ color: accent }} /> Core Technical Expertise
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {active.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 rounded-xl text-xs font-semibold border bg-slate-50 text-[#0B1F4B]"
                            style={{ borderColor: `${accent}33` }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {active.vision && (
                    <div
                      className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 flex items-start gap-3"
                      style={{ borderLeft: `4px solid ${accent}` }}
                    >
                      <FaQuoteLeft style={{ color: accent }} className="text-lg flex-shrink-0 mt-1" />
                      <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                        &ldquo;{active.vision}&rdquo;
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </GlareHover>
          </Tilt3DCard>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
