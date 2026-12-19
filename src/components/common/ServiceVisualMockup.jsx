import { motion } from 'framer-motion'
import {
  FiCheckCircle, FiShield, FiCpu, FiAward, FiGlobe, FiLock, FiTrendingUp, FiSmartphone, FiCode
} from 'react-icons/fi'

/**
 * ServiceVisualMockup
 * Renders a crisp, category-specific animated UI mockup matching the white multi-color theme.
 */
export default function ServiceVisualMockup({ category = '', accent = '#0284C7', title = '' }) {
  const cat = category.toLowerCase()

  // App Development → Sleek Smartphone Mockup
  if (cat.includes('app')) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-[240px] rounded-[34px] bg-slate-900 p-2.5 shadow-2xl border border-slate-700 mx-auto"
      >
        <div className="rounded-[26px] bg-white overflow-hidden">
          {/* Notch */}
          <div className="flex justify-center pt-2 pb-1">
            <div className="w-16 h-4 rounded-full bg-slate-900" />
          </div>
          {/* App Header */}
          <div className="px-4 py-3 flex items-center justify-between border-b border-slate-100">
            <span className="text-[11px] font-bold text-[#0B1F4B] truncate pr-2">{title.split(' ')[0]} App</span>
            <FiSmartphone size={13} style={{ color: accent }} />
          </div>
          {/* App Cards */}
          <div className="p-3.5 space-y-2.5">
            <div className="rounded-xl p-3 text-white" style={{ background: `linear-gradient(135deg, #0B1F4B, ${accent})` }}>
              <p className="text-[9px] uppercase tracking-wider opacity-80">Live Preview</p>
              <p className="text-xs font-bold mt-0.5">Native 60 FPS UI</p>
            </div>
            {[
              { label: 'Push Alerts', w: 'w-3/4' },
              { label: 'Secure API Sync', w: 'w-2/3' },
              { label: 'Offline Ready', w: 'w-1/2' },
            ].map((row, idx) => (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                className="flex items-center gap-2.5 p-2 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${accent}18`, color: accent }}>
                  <FiCheckCircle size={12} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold text-slate-700 truncate">{row.label}</p>
                  <div className={`h-1 rounded-full mt-1 ${row.w}`} style={{ backgroundColor: `${accent}55` }} />
                </div>
              </motion.div>
            ))}
          </div>
          {/* Home Indicator */}
          <div className="flex justify-center pb-2 pt-1">
            <div className="w-20 h-1 rounded-full bg-slate-300" />
          </div>
        </div>
      </motion.div>
    )
  }

  // Web Development → Crisp Browser Window Mockup
  if (cat.includes('web')) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[300px] rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden mx-auto"
      >
        <div className="px-3.5 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          </div>
          <div className="flex-1 bg-white rounded-md px-2 py-0.5 text-[10px] text-slate-400 truncate border border-slate-200">
            shorubenix.tech
          </div>
          <FiGlobe size={12} style={{ color: accent }} />
        </div>
        <div className="p-4 space-y-3">
          <div className="h-16 rounded-xl p-3 text-white flex flex-col justify-center" style={{ background: `linear-gradient(135deg, #0B1F4B, ${accent})` }}>
            <span className="text-[9px] uppercase tracking-wider opacity-80">Production Build</span>
            <span className="text-xs font-bold mt-0.5 truncate">{title}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['99 SEO', 'Fast Load', 'SSL Safe'].map((b, i) => (
              <motion.div
                key={b}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 + i * 0.1 }}
                className="rounded-lg bg-slate-50 border border-slate-200 p-2 text-center"
              >
                <p className="text-[10px] font-bold" style={{ color: accent }}>{b}</p>
              </motion.div>
            ))}
          </div>
          <div className="space-y-1.5">
            <div className="h-2 rounded-full bg-slate-200 w-5/6" />
            <div className="h-2 rounded-full bg-slate-100 w-2/3" />
          </div>
        </div>
      </motion.div>
    )
  }

  // Enterprise / Cloud / Security → Analytics & Security Panel
  if (cat.includes('enterprise')) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[300px] rounded-2xl bg-white border border-slate-200 p-5 shadow-2xl mx-auto space-y-4"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-[#0B1F4B]">System Health</span>
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <FiShield size={10} /> 99.9% Uptime
          </span>
        </div>
        <div className="flex items-end gap-2 h-24 pt-2">
          {[45, 68, 52, 84, 72, 95].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className="flex-1 rounded-t-md"
              style={{ background: i === 5 ? accent : `${accent}44` }}
            />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2.5 text-[10px]">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <FiLock size={12} style={{ color: accent }} className="mb-1" />
            <p className="font-bold text-[#0B1F4B]">Zero-Trust Auth</p>
          </div>
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
            <FiTrendingUp size={12} className="text-emerald-600 mb-1" />
            <p className="font-bold text-[#0B1F4B]">Auto-Scaling</p>
          </div>
        </div>
      </motion.div>
    )
  }

  // AI & Data → Neural Pipeline Card
  if (cat.includes('ai')) {
    const nodes = ['Data Input', 'Model / LLM', 'API Output']
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[300px] rounded-2xl bg-white border border-slate-200 p-5 shadow-2xl mx-auto space-y-3"
      >
        <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F4B] mb-2">
          <FiCpu style={{ color: accent }} /> AI Workflow Pipeline
        </div>
        {nodes.map((node, i) => (
          <motion.div
            key={node}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.12 }}
            className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200"
          >
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: accent }}>
              {i + 1}
            </div>
            <span className="text-xs font-semibold text-[#0B1F4B]">{node}</span>
            <FiCheckCircle className="ml-auto text-emerald-500" size={14} />
          </motion.div>
        ))}
      </motion.div>
    )
  }

  // Students & Academic R&D → Verified Program / Certificate Card
  if (cat.includes('student')) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[300px] rounded-2xl bg-white border-2 p-6 shadow-2xl mx-auto text-center space-y-3"
        style={{ borderColor: `${accent}44` }}
      >
        <div className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center" style={{ backgroundColor: `${accent}16`, color: accent }}>
          <FiAward size={26} />
        </div>
        <h4 className="text-sm font-extrabold font-afacad text-[#0B1F4B]">Verified Program Track</h4>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          Working Source Code • 100+ Page Docs • Live Viva Coaching • Certificate
        </p>
        <div className="pt-2 flex justify-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Mentor Reviewed
          </span>
        </div>
      </motion.div>
    )
  }

  // Blockchain & Web3 → Verified Chain Card
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-[300px] rounded-2xl bg-white border border-slate-200 p-5 shadow-2xl mx-auto space-y-3"
    >
      <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F4B]">
        <FiCode style={{ color: accent }} /> Verified Smart Contract
      </div>
      {['Block #1024 — Deployed', 'Block #1025 — Verified', 'Block #1026 — Connected'].map((b, i) => (
        <motion.div
          key={b}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.1 }}
          className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-[11px] font-semibold text-slate-700"
        >
          <span>{b}</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
        </motion.div>
      ))}
    </motion.div>
  )
}
