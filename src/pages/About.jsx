import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUsers, FiZap, FiArrowRight, FiCheckCircle, FiClock, FiMessageCircle, FiTrendingUp } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { COMPANY_INFO } from '../data/company'
import { useSiteData } from '../context/SiteDataContext'
import AnimatedLogoMark from '../components/common/AnimatedLogoMark'
import Tilt3DCard from '../components/common/Tilt3DCard'
import JourneyCardDeck3D from '../components/common/JourneyCardDeck3D'
import LeadershipShowcase from '../components/common/LeadershipShowcase'
import FadeContent from '../components/common/FadeContent'
import BlurText from '../components/BlurText'
import GlareHover from '../components/GlareHover'
import AnimatedContent from '../components/AnimatedContent'
import ShinyText from '../components/ShinyText'
import SplitText from '../components/SplitText'
import './About.css'

const milestones = [
  {
    year: '2021',
    label: 'The Spark — Two Friends & Code',
    metric: 'Co-Founders',
    desc: 'Two friends teamed up with a shared passion for building real software, starting with student guidance and hands-on coding.',
    accent: '#0284C7',
  },
  {
    year: '2022',
    label: 'Student Projects & Mentorship',
    metric: 'Academic Roots',
    desc: 'Helped college students turn final-year ideas into working Web, AI/ML, and IoT applications with line-by-line mentoring.',
    accent: '#059669',
  },
  {
    year: '2023',
    label: 'Shop Owners & Local Businesses',
    metric: 'Client Builds',
    desc: 'Expanded into commercial client projects—delivering websites, booking tools, and custom software for shop owners, gyms, and local brands.',
    accent: '#D97706',
  },
  {
    year: '2024',
    label: 'Online-First Startup Model',
    metric: '100% Online Ops',
    desc: 'Scaled seamlessly as a remote-first online IT service studio, supporting clients and students across regions with zero physical overhead.',
    accent: '#7C3AED',
  },
  {
    year: '2025',
    label: 'Official Company Registration',
    metric: 'Registered 2025',
    desc: 'Officially registered Shorubenix Info Technology in 2025—marking our transition from a student-born startup to a formal tech company.',
    accent: '#059669',
  },
  {
    year: '2026+',
    label: 'Scaling Global Tech & Internships',
    metric: 'Next Chapter',
    desc: 'Expanding custom SaaS, AI automation, international client delivery, and live industry internships while building toward 2027.',
    accent: '#0B1F4B',
  },
]

const whyUs = [
  { icon: <FiZap size={20} />, title: 'Affordable Tech Services', desc: 'Professional-grade software engineering and mentorship accessible to students, shop owners, and startups.', accent: '#0284C7' },
  { icon: <FiClock size={20} />, title: 'Fast & Reliable Delivery', desc: 'Deadline-focused agile execution with clear milestones so you stay informed at every stage.', accent: '#059669' },
  { icon: <FiMessageCircle size={20} />, title: 'Real-Time Developer Channels', desc: 'Direct accessibility via WhatsApp, Telegram, and active email support.', accent: '#7C3AED' },
  { icon: <FiCheckCircle size={20} />, title: '100% Original Custom Code', desc: 'Built cleanly from scratch to match university rubrics and enterprise production standards.', accent: '#D97706' },
  { icon: <FiTrendingUp size={20} />, title: 'Viva Training & Internships', desc: 'Complete deployment support, line-by-line code walkthroughs, and simulated viva-voce prep.', accent: '#059669' },
  { icon: <FiUsers size={20} />, title: 'Trusted Track Record', desc: 'Over 150+ successful projects and satisfied global clients and engineering scholars.', accent: '#0B1F4B' },
]

export default function About() {
  const { siteData } = useSiteData()
  const liveMilestones = siteData.milestones || milestones
  const liveFounders = siteData.founders || COMPANY_INFO.founders
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hi Shorubenix Info Technology, I would like to connect with your team!'
  )}`

  return (
    <div className="about-page page-enter bg-white text-slate-800">
      {/* ── 1. Clean Enterprise Hero ── */}
      <section className="about-hero section bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100" id="about-hero">
        <div className="app-container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="section-header max-w-3xl mx-auto flex flex-col items-center text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-5 flex-wrap">
              <AnimatedLogoMark size={48} />
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200">
                <ShinyText text="CODE • SOLVE • DELIVER" color="#047857" shineColor="#34D399" speed={2.6} className="text-xs font-extrabold tracking-wider uppercase" />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold font-afacad text-[#0B1F4B] mb-4 leading-tight">
              <BlurText
                text="Empowering Innovation & Academic Excellence"
                delay={55}
                animateBy="words"
                trigger="load"
                className="justify-center"
              />
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Shorubenix Info Technology is a digital transformation and software engineering house bridging innovative startup visions, enterprise delivery, and student R&amp;D mentorship.
            </p>
            <div className="about-hero__btns">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3 px-7 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-sm font-bold shadow-md transition-colors"
              >
                <FaWhatsapp size={18} /> Chat on WhatsApp
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 py-3 px-7 rounded-xl !text-white text-sm font-bold shadow-md hover:opacity-95 transition-all"
                style={{ background: 'linear-gradient(135deg, #0B1F4B, #0284C7)' }}
              >
                Start Your Project <FiArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. Founders / Leadership (3D Tilt + GlareHover) ── */}
      <section className="founders-sec bg-white" id="founders">
        <div className="app-container max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Our Leadership
            </span>
            <SplitText
              text="Meet Our Founder & Co-Founder"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
            <p className="text-slate-600 text-sm mt-2">
              Combining full-stack engineering mastery with dedicated operational and academic excellence.
            </p>
          </div>

          <LeadershipShowcase founders={liveFounders} />
        </div>
      </section>

      {/* ── 3. Mission & Vision (White Split Cards + FadeContent) ── */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/70" id="mission-vision">
        <div className="app-container max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              Our Purpose
            </span>
            <SplitText
              text="Mission & Vision"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
          </div>

          <FadeContent effect="focus" duration={0.85} stagger={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-7">
            <Tilt3DCard maxTilt={5} className="h-full">
              <div className="h-full rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all" style={{ borderTop: '4px solid #059669' }}>
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 mb-4">
                  Our Mission
                </span>
                <h3 className="text-2xl font-bold font-afacad text-[#0B1F4B] mb-3">
                  Democratizing High-Tech Excellence
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To offer top-tier custom software development, cloud solutions, and IEEE-compliant R&amp;D project assistance with 100% code ownership, enabling students and startups to lead in the digital era.
                </p>
              </div>
            </Tilt3DCard>

            <Tilt3DCard maxTilt={5} className="h-full">
              <div className="h-full rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all" style={{ borderTop: '4px solid #7C3AED' }}>
                <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-violet-50 text-violet-700 border border-violet-200 mb-4">
                  Our Vision
                </span>
                <h3 className="text-2xl font-bold font-afacad text-[#0B1F4B] mb-3">
                  Shaping Future SaaS &amp; AI
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  To become the most trusted technical partner for digital transformation and academic R&amp;D, converting complex ideas into scalable, production-ready software.
                </p>
              </div>
            </Tilt3DCard>
          </FadeContent>
        </div>
      </section>

      {/* ── 4. 3D Stacked Journey Deck (2021 to 2026) ── */}
      <section className="py-16 bg-white overflow-hidden" id="our-journey">
        <div className="app-container max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
              Interactive 3D Timeline
            </span>
            <SplitText
              text="Our Startup Journey"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
            <p className="text-slate-600 text-sm mt-2">
              From two friends building student projects to an officially registered online IT startup in 2025—click any stage to explore.
            </p>
          </div>

          <JourneyCardDeck3D milestones={liveMilestones} />
        </div>
      </section>

      {/* ── 5. Why Clients Choose Shorubenix (3D Bento Grid) ── */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/70" id="why-choose-us">
        <div className="app-container max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#059669]">
              Value Proposition
            </span>
            <SplitText
              text="Why Clients Choose Shorubenix"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
            <p className="text-slate-600 text-sm mt-2">
              Transparency, clean code quality, and customized delivery for both businesses and students.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyUs.map(({ icon, title, desc, accent }, idx) => (
              <AnimatedContent key={title} distance={28} duration={0.6} delay={idx * 0.05}>
                <Tilt3DCard maxTilt={5} className="h-full">
                  <GlareHover glareColor={accent} glareOpacity={0.12} borderRadius="16px" className="h-full">
                    <div className="h-full rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-all">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${accent}14`, color: accent }}
                      >
                        {icon}
                      </div>
                      <h4 className="text-lg font-bold font-afacad text-[#0B1F4B] mb-2">{title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{desc}</p>
                    </div>
                  </GlareHover>
                </Tilt3DCard>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
