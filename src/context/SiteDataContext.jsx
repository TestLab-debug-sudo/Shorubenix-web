import { createContext, useContext, useState, useEffect } from 'react'
import { COMPANY_INFO } from '../data/company'
import { COMMERCIAL_SERVICES, ACADEMIC_SERVICES } from '../data/services'
import { PROJECTS_DATA } from '../data/projects'
import { CERTIFICATES_DATA } from '../data/certificates'

const STORAGE_KEY = 'shorubenix_cms_v1'

export const DEFAULT_MILESTONES = [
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

export const DEFAULT_JOBS = [
  {
    id: 'ai-eng',
    category: 'Engineering & AI',
    title: 'Senior Full-Stack AI Engineer',
    type: 'Full-Time',
    location: 'Remote (Pan-India / Global)',
    experience: '3 - 6 Years',
    desc: 'Architect enterprise LLM pipelines, RAG agent workflows, and responsive React 19 dashboards for international enterprise clients.',
    tags: ['React 19', 'Python', 'FastAPI', 'OpenAI RAG', 'PostgreSQL', 'Docker'],
    responsibilities: [
      'Build end-to-end AI agent architectures using Python and FastAPI',
      'Develop modern responsive React 19 / Next.js web applications',
      'Integrate vector databases (Pinecone, Qdrant) for real-time document search',
      'Collaborate with UI/UX designers to refine digital customer touchpoints',
    ],
  },
  {
    id: 'ui-designer',
    category: 'Design & UI/UX',
    title: 'Lead UI/UX & Motion Designer',
    type: 'Full-Time',
    location: 'Remote / Hybrid (Madurai HQ)',
    experience: '2 - 5 Years',
    desc: 'Design clean enterprise UI systems, interactive micro-animations, and high-converting marketing experiences.',
    tags: ['Figma', 'Framer Motion', 'Design Systems', 'Prototyping'],
    responsibilities: [
      'Establish enterprise design tokens, component libraries, and visual guidelines',
      'Create high-fidelity interactive wireframes and web prototypes',
      'Partner with frontend developers to ensure 100% pixel-perfect implementation',
    ],
  },
  {
    id: 'mobile-dev',
    category: 'Engineering & AI',
    title: 'Senior Mobile Engineer (Flutter / React Native)',
    type: 'Full-Time',
    location: 'Remote',
    experience: '3+ Years',
    desc: 'Develop high-performance iOS and Android applications with smooth 60fps animations and offline sync engines.',
    tags: ['Flutter', 'React Native', 'Dart', 'iOS/Android', 'REST API'],
    responsibilities: [
      'Engineer cross-platform mobile apps for Fintech, Healthcare, and E-Commerce',
      'Implement real-time push notification and offline caching architectures',
      'Publish and optimize applications on Apple App Store and Google Play Store',
    ],
  },
  {
    id: 'intern-scholar',
    category: 'Academic & R&D',
    title: 'Student Engineering Intern & Research Fellow',
    type: 'Internship (3 - 6 Months)',
    location: 'Remote / Online',
    experience: 'Freshers / Final-Year Students',
    desc: 'Hands-on practical training for CSE/IT/ECE students in full-stack web development, AI model building, and viva voce defense.',
    tags: ['React', 'Python', 'Web Development', 'Mentorship', 'Certificate'],
    responsibilities: [
      'Learn production software practices alongside senior software engineers',
      'Build real-world web/mobile project modules under expert supervision',
      'Receive verified internship certification and portfolio deployment',
    ],
  },
  {
    id: 'telecaller-exec',
    category: 'Business & Client Relations',
    title: 'Telecaller & Client Coordinator',
    type: 'Full-Time / Part-Time',
    location: 'Madurai / Hybrid',
    experience: '0 - 2 Years (Freshers Welcome)',
    desc: 'Handle outbound and inbound client calls, explain Shorubenix IT services & internship programs, schedule consultations, and maintain CRM follow-ups.',
    tags: ['Communication', 'Tamil & English', 'CRM', 'Lead Follow-up'],
    responsibilities: [
      'Connect with prospective clients and students regarding IT solutions and training programs',
      'Schedule discovery calls and consultation appointments for the technical team',
      'Maintain daily call logs and inquiry status updates accurately',
    ],
  },
]

export const DEFAULT_INDUSTRIES = [
  {
    id: 'fintech',
    name: 'Fintech & Banking',
    links: [
      { name: 'Fintech Software', isComingSoon: true },
      { name: 'Digital Banking Platforms', isComingSoon: true },
      { name: 'E-Wallet Applications', isComingSoon: true },
      { name: 'Payment Gateway Integration', isComingSoon: true },
    ],
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Pharma',
    links: [
      { name: 'Telemedicine Apps', isComingSoon: true },
      { name: 'Hospital Management (EHR)', isComingSoon: true },
      { name: 'Health Analytics & AI', isComingSoon: true },
      { name: 'Medical Telemetry Hubs', isComingSoon: true },
    ],
  },
  {
    id: 'logistics',
    name: 'Logistics & Supply Chain',
    links: [
      { name: 'Fleet Management Software', isComingSoon: true },
      { name: 'Warehouse Automation', isComingSoon: true },
      { name: 'Supply Chain Tracking', isComingSoon: true },
    ],
  },
  {
    id: 'retail',
    name: 'E-Commerce & Retail',
    links: [
      { name: 'Multi-Vendor Marketplace', isComingSoon: true },
      { name: 'POS & Inventory Systems', isComingSoon: true },
      { name: 'Omnichannel Platforms', isComingSoon: true },
    ],
  },
]

export const THEME_PRESETS = [
  { id: 'enterprise', name: 'Enterprise White (Default)', primary: '#0B1F4B', accent: '#059669', secondary: '#7C3AED', bg: '#FFFFFF' },
  { id: 'emerald', name: 'Emerald Mint', primary: '#064E3B', accent: '#10B981', secondary: '#0284C7', bg: '#FFFFFF' },
  { id: 'violet', name: 'Royal Violet', primary: '#3B0764', accent: '#7C3AED', secondary: '#059669', bg: '#FFFFFF' },
  { id: 'amber', name: 'Executive Amber', primary: '#0F172A', accent: '#D97706', secondary: '#059669', bg: '#FFFDF7' },
  { id: 'ocean', name: 'Crisp Azure', primary: '#0C4A6E', accent: '#0284C7', secondary: '#0D9488', bg: '#F8FAFC' },
]

export const DEFAULT_SITE_DATA = {
  theme: {
    logoSrc: '/phoenix_logo.png',
    primary: '#0B1F4B',
    accent: '#059669',
    secondary: '#7C3AED',
    bg: '#FFFFFF',
  },
  founders: COMPANY_INFO.founders,
  milestones: DEFAULT_MILESTONES,
  commercialServices: COMMERCIAL_SERVICES,
  academicServices: ACADEMIC_SERVICES,
  industries: DEFAULT_INDUSTRIES,
  projects: PROJECTS_DATA,
  jobs: DEFAULT_JOBS,
  certificates: CERTIFICATES_DATA,
}

const SiteDataContext = createContext(null)

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        return { ...DEFAULT_SITE_DATA, ...parsed, theme: { ...DEFAULT_SITE_DATA.theme, ...(parsed.theme || {}) } }
      }
    } catch {
      // ignore invalid JSON
    }
    return DEFAULT_SITE_DATA
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData))
    } catch {
      // ignore quota errors
    }
  }, [siteData])

  // Apply custom theme colors dynamically to CSS variables
  useEffect(() => {
    const root = document.documentElement
    const { primary, accent, secondary, bg } = siteData.theme
    root.style.setProperty('--bg-pitch', bg)
    root.style.setProperty('--blue-primary', primary)
    root.style.setProperty('--blue-sky', accent)
    root.style.setProperty('--primary', accent)
    root.style.setProperty('--primary-dark', primary)
    root.style.setProperty('--neon-purple', secondary)
    root.style.setProperty(
      '--btn-gradient',
      `linear-gradient(135deg, ${primary} 0%, ${accent} 100%)`
    )
    root.style.setProperty(
      '--btn-gradient-hover',
      `linear-gradient(135deg, ${accent} 0%, ${secondary} 100%)`
    )
  }, [siteData.theme])

  const updateSection = (key, value) => {
    setSiteData((prev) => ({ ...prev, [key]: value }))
  }

  const updateTheme = (patch) => {
    setSiteData((prev) => ({ ...prev, theme: { ...prev.theme, ...patch } }))
  }

  const resetAllData = () => {
    localStorage.removeItem(STORAGE_KEY)
    setSiteData(DEFAULT_SITE_DATA)
  }

  return (
    <SiteDataContext.Provider value={{ siteData, updateSection, updateTheme, resetAllData }}>
      {children}
    </SiteDataContext.Provider>
  )
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext)
  if (!ctx) return { siteData: DEFAULT_SITE_DATA, updateSection: () => {}, updateTheme: () => {}, resetAllData: () => {} }
  return ctx
}
