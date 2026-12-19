import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiSliders, FiUsers, FiLayers, FiGlobe, FiFolder, FiBriefcase,
  FiAward, FiPlus, FiTrash2, FiEdit3, FiRotateCcw, FiUpload, FiCheck, FiX,
  FiEye, FiLock, FiMail, FiKey, FiLogOut, FiExternalLink
} from 'react-icons/fi'
import { useSiteData, THEME_PRESETS } from '../context/SiteDataContext'
import { useToast } from '../hooks/useToast'
import { SHEETS_CONFIG } from '../config/sheets.config'
import AnimatedLogoMark from '../components/common/AnimatedLogoMark'
import BlurText from '../components/BlurText'
import ShinyText from '../components/ShinyText'

const ADMIN_EMAIL = 'shorubenixadmin@gmail.com'
const ADMIN_PASSWORD_HASH = '890118e1bf642f8c1e92ccdad41fbdd5e87f5502e75e5491dfd7e17354f44f16'
const ADMIN_SESSION_KEY = 'shorubenix_admin_auth'
const EMAILJS_SERVICE_ID = 'service_h2xrzvl'
const EMAILJS_TEMPLATE_ID = 'template_kza61uz'
const EMAILJS_PUBLIC_KEY = 'l08Rp7PKOr-DGdhYJ'

async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await window.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

const TABS = [
  { id: 'theme', label: 'Theme & Logo', icon: <FiSliders size={15} /> },
  { id: 'about', label: 'About, Founders & Journey', icon: <FiUsers size={15} /> },
  { id: 'services', label: 'Services', icon: <FiLayers size={15} /> },
  { id: 'industries', label: 'Industries', icon: <FiGlobe size={15} /> },
  { id: 'projects', label: 'Projects', icon: <FiFolder size={15} /> },
  { id: 'jobs', label: 'Careers & Hiring', icon: <FiBriefcase size={15} /> },
  { id: 'certificates', label: 'Certificates', icon: <FiAward size={15} /> },
]

export default function Admin() {
  const { siteData, updateSection, updateTheme, resetAllData } = useSiteData()
  const { addToast } = useToast()

  // Admin Auth Gate (Email + Password + OTP)
  const [isAuthed, setIsAuthed] = useState(() => sessionStorage.getItem(ADMIN_SESSION_KEY) === '1')
  const [authStep, setAuthStep] = useState('credentials') // 'credentials' | 'otp'
  const [loginEmail, setLoginEmail] = useState(ADMIN_EMAIL)
  const [loginPass, setLoginPass] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [otpInput, setOtpInput] = useState('')
  const [sendingOtp, setSendingOtp] = useState(false)

  // CMS & Preview states
  const [activeTab, setActiveTab] = useState('theme')
  const [showPreview, setShowPreview] = useState(true)
  const [editingFounderIdx, setEditingFounderIdx] = useState(0)
  const [editingItem, setEditingItem] = useState(null)
  const [newTitle, setNewTitle] = useState('')
  const [newSub, setNewSub] = useState('')
  const [newDesc, setNewDesc] = useState('')
  const [newMeta, setNewMeta] = useState('')

  const clearForm = () => {
    setEditingItem(null)
    setNewTitle('')
    setNewSub('')
    setNewDesc('')
    setNewMeta('')
  }

  const handleRequestOtp = async (e) => {
    e.preventDefault()
    if (loginEmail.trim().toLowerCase() !== ADMIN_EMAIL) {
      addToast(`Authorized admin email is ${ADMIN_EMAIL}`, 'error')
      return
    }
    const passHash = await sha256Hex(loginPass)
    if (passHash !== ADMIN_PASSWORD_HASH) {
      addToast('Incorrect admin password. Please try again.', 'error')
      return
    }

    setSendingOtp(true)
    const rand = new Uint32Array(1)
    window.crypto.getRandomValues(rand)
    const code = String(100000 + (rand[0] % 900000))

    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            to_email: ADMIN_EMAIL,
            otp_code: code,
          },
        }),
      })
      if (!res.ok) {
        throw new Error(`EmailJS failed (${res.status})`)
      }
      setGeneratedOtp(code)
      setAuthStep('otp')
      addToast(`6-digit OTP sent to ${ADMIN_EMAIL}.`, 'success')
    } catch (err) {
      console.error('OTP email error:', err)
      addToast('Could not send OTP email. Please check EmailJS configuration and try again.', 'error')
    } finally {
      setSendingOtp(false)
    }
  }

  const handleVerifyOtp = (e) => {
    e.preventDefault()
    if (otpInput.trim() === generatedOtp) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, '1')
      setIsAuthed(true)
      addToast('Admin verified! Welcome to Shorubenix CMS.', 'success')
    } else {
      addToast('Invalid OTP code. Please check and try again.', 'error')
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY)
    setIsAuthed(false)
    setAuthStep('credentials')
    setLoginPass('')
    setOtpInput('')
  }

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      updateTheme({ logoSrc: reader.result })
      addToast('Custom logo uploaded and applied across the website!', 'success')
    }
    reader.readAsDataURL(file)
  }

  const handleFounderUpdate = (idx, field, value) => {
    const updated = (siteData.founders || []).map((f, i) =>
      i === idx ? { ...f, [field]: value } : f
    )
    updateSection('founders', updated)
  }

  const handleFounderPhotoUpload = (idx, e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      handleFounderUpdate(idx, 'imageSrc', reader.result)
      addToast('Leader photo updated!', 'success')
    }
    reader.readAsDataURL(file)
  }

  const handleAddFounderMember = (role = 'Advisor') => {
    const list = siteData.founders || []
    const newMember = {
      name: role === 'Advisor' ? 'New Advisor' : 'New Founder',
      role,
      bio: 'Add executive bio, domain expertise, and leadership focus.',
      vision: '',
      imageSrc: siteData.theme?.logoSrc || '/phoenix_logo.png',
    }
    const updated = [...list, newMember]
    updateSection('founders', updated)
    setEditingFounderIdx(updated.length - 1)
    addToast(`Added new ${role} card! Edit details below.`, 'success')
  }

  const handleDeleteFounderMember = (idx) => {
    const list = siteData.founders || []
    if (list.length <= 1) {
      addToast('At least one leadership member is required.', 'error')
      return
    }
    const updated = list.filter((_, i) => i !== idx)
    updateSection('founders', updated)
    setEditingFounderIdx(Math.max(0, idx - 1))
    addToast('Leadership member removed.', 'info')
  }

  const handleDelete = (key, matchFn, label) => {
    const next = (siteData[key] || []).filter((item, idx) => !matchFn(item, idx))
    updateSection(key, next)
    addToast(`${label} deleted.`, 'info')
  }

  const handleSaveJob = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    const list = siteData.jobs || []
    const payload = {
      id: editingItem ? editingItem.id : `job-${Date.now()}`,
      category: newSub.trim() || 'Engineering & AI',
      title: newTitle.trim(),
      type: newMeta.trim() || 'Full-Time',
      location: 'Remote / Online',
      experience: '1 - 4 Years',
      desc: newDesc.trim() || 'Work with the Shorubenix engineering team.',
      tags: ['React', 'Python', 'Cloud'],
      responsibilities: ['Collaborate on client and R&D deliverables'],
    }
    if (editingItem) {
      updateSection('jobs', list.map((j) => (j.id === editingItem.id ? payload : j)))
      addToast('Job updated!', 'success')
    } else {
      updateSection('jobs', [payload, ...list])
      addToast('New job added to Careers!', 'success')
    }
    clearForm()
  }

  const handleSaveProject = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    const list = siteData.projects || []
    const payload = {
      id: editingItem ? editingItem.id : `PRJ-${Date.now().toString().slice(-3)}`,
      category: newSub.trim() || 'AI / ML',
      title: newTitle.trim(),
      desc: newDesc.trim() || 'Custom production-ready engineering project.',
      tech: (newMeta || 'React, Python').split(',').map((s) => s.trim()).filter(Boolean),
    }
    if (editingItem) {
      updateSection('projects', list.map((p) => (p.id === editingItem.id ? payload : p)))
      addToast('Project updated!', 'success')
    } else {
      updateSection('projects', [payload, ...list])
      addToast('Project added to catalog!', 'success')
    }
    clearForm()
  }

  const handleSaveService = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    const list = siteData.commercialServices || []
    const payload = {
      id: editingItem ? editingItem.id : `srv-${Date.now()}`,
      anchors: [editingItem ? editingItem.id : 'web'],
      title: newTitle.trim(),
      badge: newSub.trim() || 'Enterprise',
      badgeColor: siteData.theme.accent || '#059669',
      desc: newDesc.trim() || 'Custom enterprise IT solution.',
      features: (newMeta || 'Fast Delivery, Secure Code').split(',').map((s) => s.trim()).filter(Boolean),
    }
    if (editingItem) {
      updateSection('commercialServices', list.map((s) => (s.id === editingItem.id ? payload : s)))
      addToast('Service updated!', 'success')
    } else {
      updateSection('commercialServices', [payload, ...list])
      addToast('Service added!', 'success')
    }
    clearForm()
  }

  const handleSaveMilestone = (e) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    const list = siteData.milestones || []
    const payload = {
      year: newSub.trim() || '2026',
      label: newTitle.trim(),
      metric: newMeta.trim() || 'Milestone',
      desc: newDesc.trim() || 'Company growth milestone.',
      accent: siteData.theme.accent || '#059669',
    }
    if (editingItem) {
      updateSection('milestones', list.map((m, i) => (i === editingItem._idx ? payload : m)))
      addToast('Milestone updated!', 'success')
    } else {
      updateSection('milestones', [...list, payload])
      addToast('Milestone added!', 'success')
    }
    clearForm()
  }

  const handleSaveCertificate = (e) => {
    e.preventDefault()
    if (!newTitle.trim() || !newSub.trim()) return
    const list = siteData.certificates || []
    const payload = {
      id: newTitle.trim().toUpperCase(),
      studentName: newSub.trim(),
      type: newMeta.trim() || 'Internship Certificate',
      program: newDesc.trim() || 'Full-Stack Web & AI Program',
      duration: 'Completed',
      issueDate: new Date().toISOString().slice(0, 10),
      mentor: 'Shorubenix Engineering Team',
      status: 'Verified',
    }
    if (editingItem) {
      updateSection('certificates', list.map((c) => (c.id === editingItem.id ? payload : c)))
      addToast('Certificate updated!', 'success')
    } else {
      updateSection('certificates', [payload, ...list])
      addToast(`Certificate ${payload.id} added!`, 'success')
    }
    clearForm()
  }

  // ── Admin Login Gate View ──
  if (!isAuthed) {
    return (
      <div className="bg-white min-h-screen pt-12 pb-20 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-white rounded-3xl border border-slate-200 p-8 shadow-xl"
        >
          <div className="flex flex-col items-center text-center mb-6">
            <AnimatedLogoMark size={64} className="mb-3" />
            <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 mb-2">
              <FiLock className="inline mr-1" /> Admin Authorization
            </span>
            <h1 className="text-2xl font-extrabold font-afacad text-[#0B1F4B]">
              Shorubenix Admin Login
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Sign in with <strong>{ADMIN_EMAIL}</strong> and verify with OTP.
            </p>
          </div>

          {authStep === 'credentials' ? (
            <form onSubmit={handleRequestOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0B1F4B] mb-1">Admin Email ID</label>
                <div className="relative">
                  <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B1F4B] mb-1">Password</label>
                <div className="relative">
                  <FiKey className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="password"
                    required
                    value={loginPass}
                    onChange={(e) => setLoginPass(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={sendingOtp}
                className="w-full py-3 rounded-xl !text-white text-sm font-bold shadow-md hover:opacity-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #0B1F4B, #059669)' }}
              >
                {sendingOtp ? 'Sending OTP...' : 'Send Email OTP'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
                OTP sent to <strong>{ADMIN_EMAIL}</strong>. Please check your inbox (and spam folder) and enter the 6-digit code below.
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B1F4B] mb-1">Enter 6-Digit OTP</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otpInput}
                  onChange={(e) => setOtpInput(e.target.value)}
                  placeholder="6-digit OTP"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-center text-lg font-mono font-bold tracking-widest text-[#0B1F4B] focus:bg-white focus:border-emerald-600 outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl !text-white text-sm font-bold shadow-md hover:opacity-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #0B1F4B, #059669)' }}
              >
                Verify &amp; Open Admin
              </button>
              <button
                type="button"
                onClick={() => setAuthStep('credentials')}
                className="w-full py-2 text-xs font-semibold text-slate-500 hover:text-[#0B1F4B]"
              >
                ← Back to Email / Password
              </button>
            </form>
          )}
        </motion.div>
      </div>
    )
  }

  const activeFounder = (siteData.founders || [])[editingFounderIdx]

  return (
    <div className="bg-white min-h-screen pt-8 pb-20 text-slate-800">
      {/* Header */}
      <section className="py-10 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <div className="app-container max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 mb-3">
              <ShinyText text="Live Website CMS" color="#047857" shineColor="#34D399" speed={2.6} />
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-afacad text-[#0B1F4B]">
              <BlurText text="Shorubenix Admin Portal" delay={40} animateBy="words" trigger="load" />
            </h1>
            <p className="text-slate-600 text-sm mt-1">
              Signed in as <strong>{ADMIN_EMAIL}</strong> — Edit Founders, About, Services, Industries, Projects, Careers, Certificates &amp; Theme.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowPreview((p) => !p)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
                showPreview
                  ? 'bg-sky-50 border-sky-200 text-sky-800'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              <FiEye size={14} /> {showPreview ? 'Hide Live Preview' : 'Show Live Preview'}
            </button>
            <button
              type="button"
              onClick={() => {
                resetAllData()
                clearForm()
                addToast('All website data & theme reset to defaults.', 'info')
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 hover:border-rose-300 hover:bg-rose-50 text-xs font-bold text-slate-600 hover:text-rose-700 transition-colors"
            >
              <FiRotateCcw size={14} /> Reset
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0B1F4B] transition-colors"
            >
              <FiLogOut size={14} /> Lock
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-10">
        <div className="app-container max-w-6xl mx-auto space-y-8">
          {/* Live Preview Bar */}
          {showPreview && (
            <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
                  <FiEye /> Real-Time Live Preview
                </span>
                <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                  {[
                    { to: '/', label: 'Home' },
                    { to: '/about', label: 'About' },
                    { to: '/services', label: 'Services' },
                    { to: '/projects', label: 'Projects' },
                    { to: '/careers', label: 'Careers' },
                    { to: '/verify', label: 'Verify' },
                  ].map((p) => (
                    <Link
                      key={p.to}
                      to={p.to}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-slate-200 hover:border-[#0B1F4B] text-[#0B1F4B]"
                    >
                      {p.label} <FiExternalLink size={10} />
                    </Link>
                  ))}
                </div>
              </div>

              {activeTab === 'about' && activeFounder ? (
                <div
                  className="rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 transition-colors"
                  style={{ backgroundColor: siteData.theme.bg }}
                >
                  <img
                    src={activeFounder.imageSrc}
                    alt={activeFounder.name}
                    className="w-20 h-20 rounded-full object-cover object-top border-4 border-white shadow-md flex-shrink-0"
                  />
                  <div className="flex-1 text-center sm:text-left space-y-1.5">
                    <span
                      className="inline-block px-3 py-1 rounded-full text-[11px] font-bold !text-white"
                      style={{ backgroundColor: siteData.theme.accent }}
                    >
                      {activeFounder.role || 'Role'}
                    </span>
                    <h4 className="text-lg font-extrabold font-afacad" style={{ color: siteData.theme.primary }}>
                      {activeFounder.name || 'Member Name'}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{activeFounder.bio}</p>
                    {activeFounder.vision && (
                      <p className="text-xs italic font-medium pt-1" style={{ color: siteData.theme.secondary }}>
                        “{activeFounder.vision}”
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  className="rounded-2xl border border-slate-200 p-5 flex flex-col md:flex-row items-center justify-between gap-5 transition-colors"
                  style={{ backgroundColor: siteData.theme.bg }}
                >
                  <div className="flex items-center gap-3.5">
                    <AnimatedLogoMark size={48} />
                    <div>
                      <p className="text-base font-extrabold font-afacad" style={{ color: siteData.theme.primary }}>
                        {newTitle.trim() || 'Shorubenix Info Technology'}
                      </p>
                      <p className="text-xs text-slate-600 line-clamp-1">
                        {newDesc.trim() || 'Live theme colors, logo, and draft card preview update here automatically.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    <span
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold !text-white"
                      style={{ backgroundColor: siteData.theme.accent }}
                    >
                      {newSub.trim() || 'Accent Pill'}
                    </span>
                    <span
                      className="px-4 py-1.5 rounded-xl text-xs font-bold !text-white shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${siteData.theme.primary}, ${siteData.theme.secondary})`,
                      }}
                    >
                      Primary CTA
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 p-2 rounded-2xl bg-slate-50 border border-slate-200">
            {TABS.map((t) => {
              const active = activeTab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id)
                    clearForm()
                  }}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? '!text-white shadow-md'
                      : 'text-slate-600 hover:text-[#0B1F4B] hover:bg-white'
                  }`}
                  style={active ? { background: 'linear-gradient(135deg, #0B1F4B, #059669)' } : undefined}
                >
                  {t.icon} {t.label}
                </button>
              )
            })}
          </div>

          {/* ── 1. THEME & LOGO TAB ── */}
          {activeTab === 'theme' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-6">
                <h2 className="text-xl font-bold font-afacad text-[#0B1F4B]">Color Pattern Presets</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {THEME_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        updateTheme({
                          primary: preset.primary,
                          accent: preset.accent,
                          secondary: preset.secondary,
                          bg: preset.bg,
                        })
                        addToast(`Applied ${preset.name}!`, 'success')
                      }}
                      className="p-4 rounded-2xl border border-slate-200 hover:border-[#0B1F4B] text-left transition-all bg-slate-50/70 hover:bg-white"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-5 h-5 rounded-full border border-slate-200" style={{ background: preset.primary }} />
                        <span className="w-5 h-5 rounded-full border border-slate-200" style={{ background: preset.accent }} />
                        <span className="w-5 h-5 rounded-full border border-slate-200" style={{ background: preset.secondary }} />
                      </div>
                      <p className="text-xs font-bold text-[#0B1F4B]">{preset.name}</p>
                    </button>
                  ))}
                </div>

                <h3 className="text-sm font-bold text-[#0B1F4B] pt-2">Custom Color Pickers</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { key: 'primary', label: 'Primary' },
                    { key: 'accent', label: 'Accent' },
                    { key: 'secondary', label: 'Secondary' },
                    { key: 'bg', label: 'Background' },
                  ].map((c) => (
                    <label key={c.key} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-1.5 text-xs font-semibold text-[#0B1F4B]">
                      <span>{c.label}</span>
                      <input
                        type="color"
                        value={siteData.theme[c.key] || '#FFFFFF'}
                        onChange={(e) => updateTheme({ [c.key]: e.target.value })}
                        className="w-full h-8 rounded cursor-pointer border-0 bg-transparent"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-6">
                <h2 className="text-xl font-bold font-afacad text-[#0B1F4B]">Upload Website Logo</h2>
                <div className="flex items-center gap-6 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <AnimatedLogoMark size={76} />
                  <div className="space-y-2">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-xs font-bold cursor-pointer shadow-sm">
                      <FiUpload size={14} /> Upload New Logo (PNG/JPG/SVG)
                      <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                    </label>
                    <p className="text-[11px] text-slate-500">Updates Navbar, Hero, Footer &amp; About instantly.</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#0B1F4B]">
                    Google Sheets Certificate Apps Script URL (Optional Live Sync)
                  </label>
                  <input
                    type="url"
                    value={siteData.theme.certSheetUrl || ''}
                    onChange={(e) => updateTheme({ certSheetUrl: e.target.value })}
                    placeholder="https://script.google.com/macros/s/.../exec"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs text-[#0B1F4B] outline-none focus:border-emerald-600"
                  />
                  <p className="text-[11px] text-slate-500">
                    Admin Gmail: <strong>{ADMIN_EMAIL}</strong> — Paste your Google Sheet Web App URL here to verify live rows.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── 2. ABOUT, FOUNDERS & JOURNEY TAB ── */}
          {activeTab === 'about' && (
            <div className="space-y-10">
              {/* Meet Our Founder, Co-Founder & Advisors Editor */}
              {activeFounder && (
                <div className="bg-white rounded-3xl border border-slate-200 p-7 shadow-sm space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-bold font-afacad text-[#0B1F4B]">
                      Meet Our Founder, Co-Founder &amp; Advisors
                    </h2>
                    <div className="flex flex-wrap items-center gap-2">
                      {(siteData.founders || []).map((f, idx) => (
                        <button
                          key={`${f.name}-${idx}`}
                          type="button"
                          onClick={() => setEditingFounderIdx(idx)}
                          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                            editingFounderIdx === idx
                              ? '!text-white bg-emerald-600 shadow-sm'
                              : 'bg-slate-100 text-slate-600 hover:text-[#0B1F4B]'
                          }`}
                        >
                          {f.role}: {f.name}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => handleAddFounderMember('Founder / Advisor')}
                        className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0B1F4B] !text-white hover:opacity-90 transition-all"
                      >
                        <FiPlus size={13} /> Add Founder / Advisor
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-4 flex flex-col items-center p-5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
                      <img
                        src={activeFounder.imageSrc}
                        alt={activeFounder.name}
                        className="w-28 h-28 rounded-full object-cover object-top border-4 border-white shadow-md"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B1F4B] !text-white text-xs font-bold cursor-pointer">
                        <FiUpload size={13} /> Change Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleFounderPhotoUpload(editingFounderIdx, e)}
                          className="hidden"
                        />
                      </label>
                      {(siteData.founders || []).length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleDeleteFounderMember(editingFounderIdx)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold hover:bg-rose-100 transition-all"
                        >
                          <FiTrash2 size={12} /> Remove Member
                        </button>
                      )}
                    </div>

                    <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">Full Name</label>
                        <input
                          value={activeFounder.name}
                          onChange={(e) => handleFounderUpdate(editingFounderIdx, 'name', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#0B1F4B]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">Role (or type custom role)</label>
                        <input
                          value={activeFounder.role}
                          onChange={(e) => handleFounderUpdate(editingFounderIdx, 'role', e.target.value)}
                          placeholder="e.g. Founder, Co-Founder, Advisor, CTO"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-[#0B1F4B]"
                        />
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {['Founder', 'Co-Founder', 'Advisor', 'Director', 'CTO'].map((presetRole) => (
                            <button
                              key={presetRole}
                              type="button"
                              onClick={() => handleFounderUpdate(editingFounderIdx, 'role', presetRole)}
                              className={`px-2 py-0.5 rounded-md text-[10px] font-bold border transition-all ${
                                activeFounder.role === presetRole
                                  ? 'bg-[#0B1F4B] !text-white border-[#0B1F4B]'
                                  : 'bg-white text-slate-600 border-slate-200 hover:border-[#0B1F4B]'
                              }`}
                            >
                              {presetRole}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">Executive Bio</label>
                        <textarea
                          rows={3}
                          value={activeFounder.bio}
                          onChange={(e) => handleFounderUpdate(editingFounderIdx, 'bio', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-700"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-500 mb-1">Vision Quote</label>
                        <input
                          value={activeFounder.vision || ''}
                          onChange={(e) => handleFounderUpdate(editingFounderIdx, 'vision', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-700"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Journey Milestones */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-afacad text-[#0B1F4B]">Startup Journey Milestones</h2>
                <form onSubmit={handleSaveMilestone} className="bg-slate-50 rounded-3xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="Year (e.g. 2027)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" required />
                  <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Milestone Title" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" required />
                  <input value={newMeta} onChange={(e) => setNewMeta(e.target.value)} placeholder="Badge (e.g. Global SaaS)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" />
                  <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Short Description" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:col-span-2 lg:col-span-3" />
                  <div className="flex gap-2">
                    <button type="submit" className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 !text-white text-xs font-bold flex items-center justify-center gap-1.5">
                      {editingItem ? <><FiCheck /> Update</> : <><FiPlus /> Add Milestone</>}
                    </button>
                    {editingItem && <button type="button" onClick={clearForm} className="p-2.5 rounded-xl bg-white border border-slate-200"><FiX /></button>}
                  </div>
                </form>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(siteData.milestones || []).map((m, idx) => (
                    <div key={`${m.year}-${idx}`} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start justify-between gap-4">
                      <div>
                        <span className="text-xs font-extrabold text-emerald-700">{m.year} • {m.metric}</span>
                        <h3 className="text-base font-bold text-[#0B1F4B] mt-0.5">{m.label}</h3>
                        <p className="text-xs text-slate-600 mt-1">{m.desc}</p>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => { setEditingItem({ ...m, _idx: idx }); setNewSub(m.year); setNewTitle(m.label); setNewMeta(m.metric); setNewDesc(m.desc) }} className="p-2 rounded-lg bg-slate-100 hover:bg-sky-50 text-sky-700"><FiEdit3 size={14} /></button>
                        <button type="button" onClick={() => handleDelete('milestones', (_, i) => i === idx, 'Milestone')} className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-rose-600"><FiTrash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── 3. SERVICES TAB ── */}
          {activeTab === 'services' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveService} className="bg-slate-50 rounded-3xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Service Title" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" required />
                <input value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="Badge (e.g. Popular)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" />
                <input value={newMeta} onChange={(e) => setNewMeta(e.target.value)} placeholder="Features (comma separated)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs lg:col-span-2" />
                <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Description" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:col-span-2 lg:col-span-3" />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 !text-white text-xs font-bold flex items-center justify-center gap-1.5">
                    {editingItem ? <><FiCheck /> Update</> : <><FiPlus /> Add Service</>}
                  </button>
                  {editingItem && <button type="button" onClick={clearForm} className="p-2.5 rounded-xl bg-white border border-slate-200"><FiX /></button>}
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(siteData.commercialServices || []).map((s) => (
                  <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-emerald-700 uppercase">{s.badge}</span>
                      <h3 className="text-base font-bold text-[#0B1F4B]">{s.title}</h3>
                      <p className="text-xs text-slate-600 mt-1">{s.desc}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => { setEditingItem(s); setNewTitle(s.title); setNewSub(s.badge); setNewMeta((s.features || []).join(', ')); setNewDesc(s.desc) }} className="p-2 rounded-lg bg-slate-100 hover:bg-sky-50 text-sky-700"><FiEdit3 size={14} /></button>
                      <button type="button" onClick={() => handleDelete('commercialServices', (item) => item.id === s.id, 'Service')} className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-rose-600"><FiTrash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── 4. INDUSTRIES TAB ── */}
          {activeTab === 'industries' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {(siteData.industries || []).map((cat, idx) => (
                <div key={cat.id} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold text-[#0B1F4B]">{cat.name}</h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Contact Now
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {cat.links.map((l, i) => (
                      <li key={i} className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-lg">
                        <span>{l.name}</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = siteData.industries.map((c, ci) =>
                              ci === idx ? { ...c, links: c.links.filter((_, li) => li !== i) } : c
                            )
                            updateSection('industries', updated)
                            addToast('Industry item removed.', 'info')
                          }}
                          className="text-rose-500 hover:text-rose-700"
                        >
                          <FiTrash2 size={13} />
                        </button>
                      </li>
                    ))}
                  </ul>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      const val = e.target.elements.item.value.trim()
                      if (!val) return
                      const updated = siteData.industries.map((c, ci) =>
                        ci === idx ? { ...c, links: [...c.links, { name: val, isComingSoon: true }] } : c
                      )
                      updateSection('industries', updated)
                      e.target.reset()
                      addToast('Industry module added!', 'success')
                    }}
                    className="flex gap-2 pt-2"
                  >
                    <input name="item" placeholder="Add new industry module..." className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs" />
                    <button type="submit" className="px-3.5 py-2 rounded-xl bg-emerald-600 !text-white text-xs font-bold"><FiPlus /></button>
                  </form>
                </div>
              ))}
            </div>
          )}

          {/* ── 5. PROJECTS TAB ── */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveProject} className="bg-slate-50 rounded-3xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Project Title" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" required />
                <input value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="Category (AI / ML, Full Stack Web)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" />
                <input value={newMeta} onChange={(e) => setNewMeta(e.target.value)} placeholder="Tech Stack (comma separated)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs lg:col-span-2" />
                <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Project Description" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:col-span-2 lg:col-span-3" />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 !text-white text-xs font-bold flex items-center justify-center gap-1.5">
                    {editingItem ? <><FiCheck /> Update</> : <><FiPlus /> Add Project</>}
                  </button>
                  {editingItem && <button type="button" onClick={clearForm} className="p-2.5 rounded-xl bg-white border border-slate-200"><FiX /></button>}
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(siteData.projects || []).map((p) => (
                  <div key={p.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-violet-700 uppercase">{p.category} • #{p.id}</span>
                      <h3 className="text-base font-bold text-[#0B1F4B]">{p.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">{p.desc}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => { setEditingItem(p); setNewTitle(p.title); setNewSub(p.category); setNewMeta((p.tech || []).join(', ')); setNewDesc(p.desc) }} className="p-2 rounded-lg bg-slate-100 hover:bg-sky-50 text-sky-700"><FiEdit3 size={14} /></button>
                      <button type="button" onClick={() => handleDelete('projects', (item) => item.id === p.id, 'Project')} className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-rose-600"><FiTrash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── 6. CAREERS & HIRING TAB ── */}
          {activeTab === 'jobs' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveJob} className="bg-slate-50 rounded-3xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Job Title (e.g. React Developer / Telecaller)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" required />
                <input value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="Category (Engineering & AI / Business)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" />
                <div className="sm:col-span-2 space-y-1.5">
                  <input value={newMeta} onChange={(e) => setNewMeta(e.target.value)} placeholder="Type (Full-Time / Part-Time / Internship / Contract)" className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" />
                  <div className="flex flex-wrap gap-1.5">
                    {['Full-Time', 'Part-Time', 'Full-Time / Part-Time', 'Internship', 'Contract', 'Remote / Hybrid'].map((jobType) => (
                      <button
                        key={jobType}
                        type="button"
                        onClick={() => setNewMeta(jobType)}
                        className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                          newMeta === jobType
                            ? 'bg-[#0B1F4B] !text-white border-[#0B1F4B]'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-[#0B1F4B]'
                        }`}
                      >
                        {jobType}
                      </button>
                    ))}
                  </div>
                </div>
                <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Role Description" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:col-span-2 lg:col-span-3" />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 !text-white text-xs font-bold flex items-center justify-center gap-1.5">
                    {editingItem ? <><FiCheck /> Update</> : <><FiPlus /> Post Job</>}
                  </button>
                  {editingItem && <button type="button" onClick={clearForm} className="p-2.5 rounded-xl bg-white border border-slate-200"><FiX /></button>}
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(siteData.jobs || []).map((j) => (
                  <div key={j.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-emerald-700 uppercase">{j.category} • {j.type}</span>
                      <h3 className="text-base font-bold text-[#0B1F4B]">{j.title}</h3>
                      <p className="text-xs text-slate-600 mt-1">{j.desc}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => { setEditingItem(j); setNewTitle(j.title); setNewSub(j.category); setNewMeta(j.type); setNewDesc(j.desc) }} className="p-2 rounded-lg bg-slate-100 hover:bg-sky-50 text-sky-700"><FiEdit3 size={14} /></button>
                      <button type="button" onClick={() => handleDelete('jobs', (item) => item.id === j.id, 'Job')} className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-rose-600"><FiTrash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── 7. CERTIFICATES TAB ── */}
          {activeTab === 'certificates' && (
            <div className="space-y-6">
              <form onSubmit={handleSaveCertificate} className="bg-slate-50 rounded-3xl border border-slate-200 p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Cert ID (SHS-INT-2026-0002)" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs uppercase" required />
                <input value={newSub} onChange={(e) => setNewSub(e.target.value)} placeholder="Student Name" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" required />
                <input value={newMeta} onChange={(e) => setNewMeta(e.target.value)} placeholder="Internship / Course Certificate" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs" />
                <input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Program / Course Name" className="bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:col-span-2 lg:col-span-3" />
                <div className="flex gap-2">
                  <button type="submit" className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 !text-white text-xs font-bold flex items-center justify-center gap-1.5">
                    {editingItem ? <><FiCheck /> Update</> : <><FiPlus /> Issue Cert</>}
                  </button>
                  {editingItem && <button type="button" onClick={clearForm} className="p-2.5 rounded-xl bg-white border border-slate-200"><FiX /></button>}
                </div>
              </form>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(siteData.certificates || []).map((c) => (
                  <div key={c.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold text-emerald-700 uppercase">{c.id} • {c.type}</span>
                      <h3 className="text-base font-bold text-[#0B1F4B]">{c.studentName}</h3>
                      <p className="text-xs text-slate-600 mt-0.5">{c.program}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => { setEditingItem(c); setNewTitle(c.id); setNewSub(c.studentName); setNewMeta(c.type); setNewDesc(c.program) }} className="p-2 rounded-lg bg-slate-100 hover:bg-sky-50 text-sky-700"><FiEdit3 size={14} /></button>
                      <button type="button" onClick={() => handleDelete('certificates', (item) => item.id === c.id, 'Certificate')} className="p-2 rounded-lg bg-slate-100 hover:bg-rose-50 text-rose-600"><FiTrash2 size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
