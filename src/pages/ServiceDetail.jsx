import { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiArrowLeft, FiArrowRight, FiCheckCircle, FiLayers, FiUsers, FiCpu
} from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'
import { SERVICE_DETAILS } from '../data/serviceDetails'
import { COMPANY_INFO } from '../data/company'
import ServiceVisualMockup from '../components/common/ServiceVisualMockup'
import BlurText from '../components/BlurText'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = SERVICE_DETAILS[slug]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!service) {
    return <Navigate to="/services" replace />
  }

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi Shorubenix Info Technology, I would like details and pricing for "${service.title}".`
  )}`

  const relatedItems = (service.related || [])
    .map((key) => ({ key, ...SERVICE_DETAILS[key] }))
    .filter((item) => item && item.title)

  return (
    <div className="bg-white min-h-screen pt-28 pb-20">
      {/* Breadcrumb & Hero */}
      <section className="py-12 bg-gradient-to-b from-slate-50 to-white border-b border-slate-100">
        <div className="app-container max-w-5xl mx-auto">
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link to="/services" className="inline-flex items-center gap-1.5 hover:text-[#0B1F4B] transition-colors">
              <FiArrowLeft /> Services
            </Link>
            <span>/</span>
            <span style={{ color: service.accent }}>{service.category}</span>
          </div>

          <motion.div
            key={slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-8"
          >
            <div className="max-w-2xl">
              <span
                className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
                style={{
                  backgroundColor: `${service.accent}14`,
                  color: service.accent,
                  border: `1px solid ${service.accent}33`,
                }}
              >
                {service.category}
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold font-afacad text-[#0B1F4B] leading-tight mb-4">
                <BlurText
                  text={service.title}
                  delay={45}
                  animateBy="words"
                  trigger="load"
                />
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                {service.tagline}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-3 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white text-sm font-bold transition-colors shadow-md"
                >
                  <FaWhatsapp size={18} /> WhatsApp Inquiry
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 py-3 px-6 rounded-xl !text-white text-sm font-bold transition-all shadow-md hover:opacity-95"
                  style={{ background: `linear-gradient(135deg, #0B1F4B, ${service.accent})` }}
                >
                  Get Free Quote <FiArrowRight />
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center w-full md:w-auto">
              <ServiceVisualMockup
                category={service.category}
                accent={service.accent}
                title={service.title}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Overview & Ideal For */}
      <section className="py-14 bg-white">
        <div className="app-container max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
            <div className="flex items-center gap-2.5 mb-3">
              <FiLayers style={{ color: service.accent }} size={20} />
              <h2 className="text-xl font-bold font-afacad text-[#0B1F4B]">What We Do</h2>
            </div>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
              {service.overview}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {service.whatWeBuild.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <FiCheckCircle style={{ color: service.accent }} className="flex-shrink-0 mt-0.5" size={16} />
                  <span className="text-xs sm:text-sm font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <FiUsers style={{ color: service.accent }} size={18} />
                <h3 className="text-base font-bold font-afacad text-[#0B1F4B]">Ideal For</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.idealFor.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <div className="flex items-center gap-2 mb-3">
                <FiCpu style={{ color: service.accent }} size={18} />
                <h3 className="text-base font-bold font-afacad text-[#0B1F4B]">Tech Stack</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                    style={{
                      backgroundColor: `${service.accent}12`,
                      color: service.accent,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section className="py-14 bg-slate-50 border-y border-slate-200/70">
        <div className="app-container max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: service.accent }}>
              Our Delivery Process
            </span>
            <h2 className="text-3xl font-bold font-afacad text-[#0B1F4B] mt-1">
              How We Build It
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
                style={{ borderTop: `3px solid ${service.accent}` }}
              >
                <span className="text-2xl font-extrabold font-afacad" style={{ color: service.accent }}>
                  {step.step}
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

      {/* Related Services */}
      {relatedItems.length > 0 && (
        <section className="py-14 bg-white">
          <div className="app-container max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold font-afacad text-[#0B1F4B] mb-6 text-center">
              Explore Related Services
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedItems.map((item) => (
                <Link
                  key={item.key}
                  to={`/services/${item.key}`}
                  className="group bg-white rounded-2xl border border-slate-200 p-6 hover:border-slate-300 hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: item.accent }}>
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold font-afacad text-[#0B1F4B] mt-1 mb-2 group-hover:text-emerald-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: item.accent }}>
                    Explore Details <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
