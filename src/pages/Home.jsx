import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiArrowRight, FiCode, FiGlobe, FiCloud, FiCpu,
  FiAward, FiBriefcase, FiBookOpen, FiCheckCircle, FiShield, FiZap
} from 'react-icons/fi'
import { FaWhatsapp, FaReact, FaPython, FaNodeJs, FaAws, FaDocker } from 'react-icons/fa'
import { SiNextdotjs, SiFlutter, SiPytorch, SiTailwindcss } from 'react-icons/si'
import { COMPANY_INFO } from '../data/company'
import AnimatedLogoMark from '../components/common/AnimatedLogoMark'
import FadeContent from '../components/common/FadeContent'
import BlurText from '../components/BlurText'
import RotatingText from '../components/RotatingText'
import LogoLoop from '../components/LogoLoop'
import GlareHover from '../components/GlareHover'
import ShinyText from '../components/ShinyText'
import SplitText from '../components/SplitText'
import GoogleReviews from '../components/common/GoogleReviews'
import './Home.css'

const TECH_LOGOS = [
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><FaReact className="text-sky-500 text-xl" /> React 19</span>, title: 'React 19' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><SiNextdotjs className="text-slate-900 text-xl" /> Next.js</span>, title: 'Next.js' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><SiFlutter className="text-sky-600 text-xl" /> Flutter</span>, title: 'Flutter' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><FaPython className="text-amber-500 text-xl" /> Python</span>, title: 'Python' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><FaNodeJs className="text-emerald-600 text-xl" /> Node.js</span>, title: 'Node.js' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><FaAws className="text-orange-500 text-xl" /> AWS Cloud</span>, title: 'AWS' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><SiPytorch className="text-rose-500 text-xl" /> PyTorch AI</span>, title: 'PyTorch' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><FaDocker className="text-blue-600 text-xl" /> Docker</span>, title: 'Docker' },
  { node: <span className="inline-flex items-center gap-2 text-slate-700 font-semibold text-sm"><SiTailwindcss className="text-teal-500 text-xl" /> Tailwind</span>, title: 'Tailwind CSS' },
]

const BUSINESS_HIGHLIGHTS = [
  {
    slug: 'web',
    icon: <FiGlobe size={22} />,
    title: 'Web & E-Commerce',
    desc: 'Fast business websites, shop portals, PWAs, and custom web apps engineered for growth.',
    accent: '#0284C7',
  },
  {
    slug: 'flutter',
    icon: <FiCode size={22} />,
    title: 'Mobile App Development',
    desc: 'Smooth Android, iOS, Flutter, and React Native apps built from a single clean roadmap.',
    accent: '#059669',
  },
  {
    slug: 'cloud',
    icon: <FiCloud size={22} />,
    title: 'Enterprise, Cloud & ERP',
    desc: 'Scalable ERP/CRM systems, secure APIs, AWS hosting, and automated CI/CD pipelines.',
    accent: '#0B1F4B',
  },
  {
    slug: 'ai',
    icon: <FiCpu size={22} />,
    title: 'AI & Automation Agents',
    desc: 'Practical LLM chatbots, RAG pipelines, predictive analytics, and business automation.',
    accent: '#7C3AED',
  },
]

const STUDENT_HIGHLIGHTS = [
  {
    slug: 'final-year-projects',
    icon: <FiAward size={22} />,
    title: 'Final Year Projects',
    desc: 'CSE, IT, AI/ML, Data Science & IoT projects with source code, 100+ page report & viva prep.',
    accent: '#059669',
  },
  {
    slug: 'internships-training',
    icon: <FiBriefcase size={22} />,
    title: 'Internships & Training',
    desc: 'Hands-on Full-Stack, React, Python & AI internships with live projects and verified certificates.',
    accent: '#D97706',
  },
  {
    slug: 'academic-research-pub',
    icon: <FiBookOpen size={22} />,
    title: 'IEEE & Scopus Papers',
    desc: 'Original implementation, LaTeX formatting, literature survey, and journal submission guidance.',
    accent: '#7C3AED',
  },
]

const STATS = [
  { value: '150+', label: 'Projects Delivered', accent: '#0284C7' },
  { value: '4.9 ★', label: 'Google Rating', accent: '#D97706' },
  { value: '27', label: 'Specialized Services', accent: '#059669' },
  { value: '24/7', label: 'Direct Dev Support', accent: '#7C3AED' },
]

const DELIVERY_STEPS = [
  { num: '01', title: 'Discover & Scope', desc: 'Clarify goals, features, budget, and timeline on a quick call or WhatsApp.', accent: '#0284C7' },
  { num: '02', title: 'Design & Architect', desc: 'Clean responsive UI layouts, system flow, and scalable database planning.', accent: '#059669' },
  { num: '03', title: 'Build & Review', desc: 'Agile milestones with live demos so you see real progress every step.', accent: '#7C3AED' },
  { num: '04', title: 'Launch & Support', desc: 'Deploy securely with SSL, documentation, viva coaching, and ongoing care.', accent: '#D97706' },
]

export default function Home() {
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hi Shorubenix Info Technology, I would like to discuss a project or internship!'
  )}`

  return (
    <div className="bg-white text-slate-800 min-h-screen">
      {/* ── 1. Clean Enterprise White Hero ── */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-100">
        <div className="app-container max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200 mb-5">
                <ShinyText text="CODE • SOLVE • DELIVER" color="#047857" shineColor="#34D399" speed={2.6} />
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-afacad text-[#0B1F4B] leading-[1.12] mb-5">
                <BlurText
                  text="Modern IT Solutions for"
                  delay={60}
                  animateBy="words"
                  direction="top"
                  trigger="load"
                  className="inline-flex flex-wrap justify-center lg:justify-start"
                />{' '}
                <span className="inline-block mt-1">
                  <RotatingText
                    texts={['Global Clients', 'Shop Owners', 'Engineering Students', 'IEEE Scholars']}
                    mainClassName="px-3.5 py-1 rounded-2xl text-white inline-flex overflow-hidden shadow-md"
                    style={{ background: 'linear-gradient(135deg, #0284C7 0%, #059669 55%, #7C3AED 100%)' }}
                    rotationInterval={2400}
                  />
                </span>
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
                Shorubenix Info Technology builds scalable websites, mobile apps, ERP/Cloud systems, and AI automation for businesses — while guiding engineering students with final-year projects, internships, and IEEE publications.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3.5 mb-8">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 py-3.5 px-7 rounded-xl text-white text-sm font-bold shadow-md hover:opacity-95 transition-all"
                  style={{ background: 'linear-gradient(135deg, #0B1F4B, #0284C7)' }}
                >
                  Explore Services <FiArrowRight />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3.5 px-7 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md transition-colors"
                >
                  <FaWhatsapp size={18} /> WhatsApp Inquiry
                </a>
              </div>

              <div className="flex flex-wrap justify-center lg:justify-start gap-5 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <FiCheckCircle className="text-emerald-600" /> Fast Agile Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiShield className="text-sky-600" /> Secure Production Code
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FiZap className="text-violet-600" /> Verified Mentorship
                </span>
              </div>
            </motion.div>

            {/* Right: Crisp Official Animated Brand Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="w-full max-w-sm bg-white rounded-3xl border border-slate-200 p-8 shadow-xl shadow-slate-200/60 text-center flex flex-col items-center">
                <AnimatedLogoMark size={200} className="my-2" />
                <div className="w-full h-px bg-slate-100 my-4" />
                <div className="grid grid-cols-2 gap-3 w-full text-left">
                  <Link
                    to="/services/web"
                    className="p-3 rounded-xl bg-sky-50 border border-sky-100 hover:border-sky-300 transition-colors"
                  >
                    <p className="text-[11px] font-bold text-sky-700 uppercase">Business IT</p>
                    <p className="text-xs font-semibold text-[#0B1F4B] mt-0.5">Web, App &amp; AI</p>
                  </Link>
                  <Link
                    to="/services/internships-training"
                    className="p-3 rounded-xl bg-violet-50 border border-violet-100 hover:border-violet-300 transition-colors"
                  >
                    <p className="text-[11px] font-bold text-violet-700 uppercase">Students</p>
                    <p className="text-xs font-semibold text-[#0B1F4B] mt-0.5">Projects &amp; IEEE</p>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 1.5 Seamless Tech Stack Marquee (React Bits LogoLoop) ── */}
      <section className="py-7 bg-white border-b border-slate-100 overflow-hidden">
        <div className="app-container max-w-6xl mx-auto">
          <LogoLoop
            logos={TECH_LOGOS}
            speed={55}
            gap={44}
            logoHeight={28}
            pauseOnHover
            fadeOut
            fadeOutColor="#ffffff"
          />
        </div>
      </section>

      {/* ── 2. Trust Stats Bar ── */}
      <section className="py-12 bg-white border-b border-slate-100">
        <div className="app-container max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6 text-center"
            >
              <div className="text-3xl font-extrabold font-afacad" style={{ color: stat.accent }}>
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-slate-600 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 3. Business & Global Clients Track ── */}
      <section className="py-16 bg-white">
        <div className="app-container max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              For Enterprises, Startups &amp; Shop Owners
            </span>
            <SplitText
              text="Commercial IT Solutions"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
          </div>
          <FadeContent effect="focus" duration={0.9} stagger={0.08} threshold={0.12} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUSINESS_HIGHLIGHTS.map((item) => (
              <GlareHover
                key={item.slug}
                glareColor={item.accent}
                glareOpacity={0.14}
                borderRadius="16px"
                className="h-full"
              >
                <Link
                  to={`/services/${item.slug}`}
                  className="h-full block rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all"
                  style={{ borderTop: `3px solid ${item.accent}` }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${item.accent}14`, color: item.accent }}
                  >
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-bold font-afacad text-[#0B1F4B] mb-2">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{item.desc}</p>
                  <span className="inline-flex items-center gap-1 text-xs font-bold" style={{ color: item.accent }}>
                    View Details <FiArrowRight />
                  </span>
                </Link>
              </GlareHover>
            ))}
          </FadeContent>
        </div>
      </section>

      {/* ── 4. Students, Internships & IEEE Track ── */}
      <section className="py-16 bg-slate-50 border-y border-slate-200/70">
        <div className="app-container max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600">
              For Engineering Students &amp; Research Scholars
            </span>
            <SplitText
              text="Projects, Internships & IEEE R&D"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
          </div>
          <FadeContent effect="focus" duration={0.9} stagger={0.1} threshold={0.12} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STUDENT_HIGHLIGHTS.map((item) => (
              <motion.div
                key={item.slug}
                whileHover={{ y: -5 }}
              >
                <Link
                  to={`/services/${item.slug}`}
                  className="h-full block rounded-2xl bg-white border border-slate-200 p-7 shadow-sm hover:shadow-lg transition-all"
                  style={{ borderTop: `3px solid ${item.accent}` }}
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${item.accent}14`, color: item.accent }}
                  >
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold font-afacad text-[#0B1F4B] mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{item.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: item.accent }}>
                    Explore Program <FiArrowRight />
                  </span>
                </Link>
              </motion.div>
            ))}
          </FadeContent>
        </div>
      </section>

      {/* ── 5. Delivery Process ── */}
      <section className="py-16 bg-white">
        <div className="app-container max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0284C7]">
              How We Work
            </span>
            <SplitText
              text="Simple 4-Step Delivery Process"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DELIVERY_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-6"
              >
                <span className="text-2xl font-extrabold font-afacad" style={{ color: step.accent }}>
                  {step.num}
                </span>
                <h3 className="text-base font-bold font-afacad text-[#0B1F4B] mt-2 mb-1.5">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Reviews Section ── */}
      <section className="py-16 bg-slate-50 border-t border-slate-200/70" id="reviews">
        <div className="app-container max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600">
              Verified Feedback
            </span>
            <SplitText
              text="Client & Student Reviews"
              tag="h2"
              splitType="words"
              effect="wave"
              duration={0.65}
              delay={45}
              className="text-3xl sm:text-4xl font-bold font-afacad text-[#0B1F4B] mt-1 justify-center"
            />
          </div>
          <GoogleReviews />
        </div>
      </section>
    </div>
  )
}
