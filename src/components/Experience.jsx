import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, FolderOpen } from 'lucide-react'

const experiences = [
  {
    company: 'Lanna Hospital',
    role: 'Medical Records Officer',
    duration: '2022 — 2026',
    icon: Briefcase,
    gradient: 'from-brand-indigo to-brand-violet',
    dot: 'bg-brand-indigo',
    points: [
      'Provided professional service and coordination under pressure.',
      'Managed databases with Excel and prepared reports.',
      'Collaborated across departments and solved operational problems.',
    ],
  },
  {
    company: 'Idektep — Robotics & Invention Program',
    role: 'Teaching Assistant',
    duration: '2025 — 2026',
    icon: GraduationCap,
    gradient: 'from-brand-pink to-brand-amber',
    dot: 'bg-brand-pink',
    points: [
      'Taught Arduino and micro:bit basics.',
      'Guided students in projects and competitions.',
      'Explained technical concepts in simple ways.',
    ],
    cta: {
      label: 'View work atmosphere',
      href: 'https://drive.google.com/drive/folders/1-2u9MV3NmFvBQRQzJdOYCHBRTAXAKPxz?usp=drive_link',
    },
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">Experience</span>
          <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            A timeline of <span className="text-gradient">growth.</span>
          </h2>
        </div>

        <div className="relative mx-auto max-w-3xl">
          {/* vertical line */}
          <div
            aria-hidden
            className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-brand-indigo/40 via-brand-pink/30 to-transparent sm:left-1/2 sm:-translate-x-1/2"
          />

          <ul className="space-y-12">
            {experiences.map((exp, i) => {
              const Icon = exp.icon
              const isLeft = i % 2 === 0
              return (
                <li key={exp.company} className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="relative grid gap-6 sm:grid-cols-2"
                  >
                    {/* dot on the central line */}
                    <span
                      aria-hidden
                      className={`absolute left-5 top-6 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full ${exp.dot} ring-4 ring-white sm:left-1/2`}
                    />

                    {/* card — explicit grid placement so card 1 → left, card 2 → right */}
                    <div
                      className={`pl-14 sm:pl-0 ${
                        isLeft
                          ? 'sm:col-start-1 sm:pr-10 sm:text-right'
                          : 'sm:col-start-2 sm:pl-10'
                      }`}
                    >
                      <div className="card card-hover">
                        <div className={`mb-3 flex items-center gap-3 ${isLeft ? 'sm:justify-end' : ''}`}>
                          <span className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${exp.gradient} text-white shadow-soft`}>
                            <Icon size={16} />
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-500">
                            {exp.duration}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-ink-900">{exp.role}</h3>
                        <p className="text-sm text-ink-500">{exp.company}</p>
                        <ul className={`mt-4 space-y-2 text-sm leading-relaxed text-ink-600 ${isLeft ? 'sm:text-right' : ''}`}>
                          {exp.points.map((p) => (
                            <li key={p} className="flex gap-2 sm:items-start">
                              <span className={`mt-1.5 h-1 w-1 flex-none rounded-full bg-ink-400 ${isLeft ? 'sm:order-2' : ''}`} />
                              <span className="flex-1">{p}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.cta && (
                          <div className={`mt-5 flex ${isLeft ? 'sm:justify-end' : 'sm:justify-start'}`}>
                            <a
                              href={exp.cta.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`group inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${exp.gradient} px-4 py-2 text-xs font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft-lg`}
                            >
                              <FolderOpen size={14} />
                              {exp.cta.label}
                              <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
