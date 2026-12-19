import {
  FaPython, FaReact, FaNodeJs, FaJava, FaDocker, FaAws
} from 'react-icons/fa6'
import { SiTypescript, SiCplusplus, SiSolidity, SiOpenai } from 'react-icons/si'
import LogoLoop from '../LogoLoop'
import ShinyText from '../ShinyText'

const techBadges = [
  { name: 'Python', icon: <FaPython className="text-[#3776AB]" />, accent: '#3776AB' },
  { name: 'React 19', icon: <FaReact className="text-[#0284C7]" />, accent: '#0284C7' },
  { name: 'TypeScript', icon: <SiTypescript className="text-[#3178C6]" />, accent: '#3178C6' },
  { name: 'Node.js', icon: <FaNodeJs className="text-[#059669]" />, accent: '#059669' },
  { name: 'Generative AI', icon: <SiOpenai className="text-[#0D9488]" />, accent: '#0D9488' },
  { name: 'Java', icon: <FaJava className="text-[#D97706]" />, accent: '#D97706' },
  { name: 'AWS Cloud', icon: <FaAws className="text-[#EA580C]" />, accent: '#EA580C' },
  { name: 'Docker', icon: <FaDocker className="text-[#2563EB]" />, accent: '#2563EB' },
  { name: 'C++', icon: <SiCplusplus className="text-[#1D4ED8]" />, accent: '#1D4ED8' },
  { name: 'Solidity Web3', icon: <SiSolidity className="text-[#7C3AED]" />, accent: '#7C3AED' },
]

const logoItems = techBadges.map((item) => ({
  title: item.name,
  node: (
    <div
      className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all"
      style={{ borderBottom: `3px solid ${item.accent}` }}
    >
      <span className="text-xl">{item.icon}</span>
      <span className="text-sm font-bold text-[#0B1F4B] font-sansation whitespace-nowrap">
        {item.name}
      </span>
    </div>
  ),
}))

export default function FloatingTechUniverse3D() {
  return (
    <div className="relative w-full py-10 overflow-hidden bg-slate-50/90 rounded-3xl border border-slate-200/90 shadow-sm">
      <div className="app-container text-center mb-7">
        <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-50 border border-emerald-200">
          <ShinyText text="Digital Universe Technologies" color="#047857" shineColor="#34D399" speed={2.6} />
        </span>
        <h3 className="text-2xl sm:text-3xl font-bold font-afacad text-[#0B1F4B] mt-3">
          Recognized Engineering Ecosystems
        </h3>
      </div>

      <LogoLoop
        logos={logoItems}
        speed={58}
        gap={24}
        logoHeight={44}
        pauseOnHover
        scaleOnHover
        fadeOut
        fadeOutColor="#f8fafc"
      />
    </div>
  )
}
