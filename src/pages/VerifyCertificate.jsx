import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiSearch, FiAward, FiCheckCircle, FiAlertCircle, FiCalendar, FiClock, FiUser, FiBookOpen
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { verifyCertificateById } from '../data/certificates'
import { useSiteData } from '../context/SiteDataContext'
import { COMPANY_INFO } from '../data/company'
import AnimatedLogoMark from '../components/common/AnimatedLogoMark'
import Tilt3DCard from '../components/common/Tilt3DCard'
import BlurText from '../components/BlurText'
import ShinyText from '../components/ShinyText'
import GlareHover from '../components/GlareHover'

export default function VerifyCertificate() {
  const { siteData } = useSiteData()
  const certificatesList = siteData.certificates || []
  const [searchParams, setSearchParams] = useSearchParams()
  const initialId = searchParams.get('id') || ''

  const [queryId, setQueryId] = useState(initialId)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [checked, setChecked] = useState(false)

  const runVerification = async (idToCheck) => {
    const clean = idToCheck.trim()
    if (!clean) return
    setLoading(true)
    setChecked(false)
    try {
      const found = await verifyCertificateById(clean, certificatesList, siteData.theme?.certSheetUrl)
      setResult(found)
      setChecked(true)
    } catch {
      setResult(null)
      setChecked(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (initialId) {
      runVerification(initialId)
    }
  }, [initialId])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!queryId.trim()) return
    setSearchParams({ id: queryId.trim().toUpperCase() })
    runVerification(queryId)
  }

  const isInternship = result?.type?.toLowerCase().includes('internship')
  const accent = isInternship ? '#7C3AED' : '#059669'

  const supportUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi Shorubenix Info Technology, I would like to verify Certificate ID: ${queryId || 'N/A'}.`
  )}`

  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      {/* Header */}
      <section className="py-10 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <div className="app-container max-w-3xl mx-auto text-center">
          <div className="flex justify-center mb-4">
            <AnimatedLogoMark size={60} />
          </div>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 mb-4">
            <ShinyText text="Official Credential Portal" color="#047857" shineColor="#34D399" speed={2.6} />
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold font-afacad text-[#0B1F4B] mb-3">
            <BlurText
              text="Course & Internship Certificate Verification"
              delay={45}
              animateBy="words"
              trigger="load"
              className="justify-center"
            />
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Enter your Shorubenix Certificate ID (printed on your Course or Internship certificate) to verify authenticity instantly.
          </p>
        </div>
      </section>

      {/* Search & Result */}
      <section className="py-12 bg-white">
        <div className="app-container max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row gap-3 mb-10"
          >
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="Enter Certificate ID (e.g., SHS-INT-2026-0001)"
                className="w-full bg-white border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm font-semibold text-[#0B1F4B] placeholder:text-slate-400 focus:border-emerald-600 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-7 py-3 rounded-xl !text-white text-sm font-bold shadow-md hover:opacity-95 transition-all disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg, #0B1F4B, #059669)' }}
            >
              {loading ? 'Verifying...' : 'Verify Now'}
            </button>
          </form>

          {/* Result Area */}
          <AnimatePresence mode="wait">
            {checked && result && (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <Tilt3DCard maxTilt={4}>
                  <GlareHover glareColor={accent} glareOpacity={0.12} borderRadius="24px">
                    <div
                      className="rounded-3xl bg-white border border-slate-200 p-8 shadow-xl"
                      style={{ borderTop: `5px solid ${accent}` }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100 mb-6">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center"
                            style={{ backgroundColor: `${accent}15`, color: accent }}
                          >
                            <FiAward size={26} />
                          </div>
                          <div>
                            <span
                              className="text-[11px] font-extrabold uppercase tracking-wider block"
                              style={{ color: accent }}
                            >
                              {result.type}
                            </span>
                            <h2 className="text-xl font-bold font-afacad text-[#0B1F4B]">
                              {result.id}
                            </h2>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold">
                          <FiCheckCircle size={15} /> {result.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
                            <FiUser size={13} /> Recipient Name
                          </p>
                          <p className="font-bold text-[#0B1F4B]">{result.studentName}</p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
                            <FiBookOpen size={13} /> Program / Track
                          </p>
                          <p className="font-bold text-[#0B1F4B]">{result.program}</p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
                            <FiClock size={13} /> Duration
                          </p>
                          <p className="font-semibold text-slate-700">{result.duration}</p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                          <p className="text-[11px] font-bold uppercase text-slate-400 flex items-center gap-1.5 mb-1">
                            <FiCalendar size={13} /> Issue Date
                          </p>
                          <p className="font-semibold text-slate-700">{result.issueDate}</p>
                        </div>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                        <span>Issued by <strong className="text-[#0B1F4B]">Shorubenix Info Technology</strong></span>
                        <Link to="/services/internships-training" className="font-bold text-emerald-700 hover:underline">
                          Explore Internships &amp; Courses →
                        </Link>
                      </div>
                    </div>
                  </GlareHover>
                </Tilt3DCard>
              </motion.div>
            )}

            {checked && !result && (
              <motion.div
                key="not-found"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl bg-rose-50/70 border border-rose-200 p-8 text-center"
              >
                <FiAlertCircle size={36} className="text-rose-600 mx-auto mb-3" />
                <h3 className="text-xl font-bold font-afacad text-[#0B1F4B] mb-2">
                  Certificate ID Not Found
                </h3>
                <p className="text-sm text-slate-600 mb-5 max-w-md mx-auto">
                  We couldn&apos;t find a record for <strong>{queryId}</strong>. Please double-check the ID or contact our support desk for manual verification.
                </p>
                <a
                  href={supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-2.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-xs font-bold shadow-md transition-colors"
                >
                  <FaWhatsapp size={16} /> Verify via WhatsApp
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  )
}
