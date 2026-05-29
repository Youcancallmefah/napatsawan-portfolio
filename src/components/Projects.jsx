import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Pastel Pop Cafe',
    description:
      'Modern responsive cafe website with clean UI and responsive layout.',
    link: 'https://pastel-pop-cafe.vercel.app/',
    image: '/projects/01-pastel-pop-cafe.png',
    tags: ['HTML', 'CSS', 'Static Site'],
    chipBg: 'bg-pink-50 text-pink-700 border-pink-100',
    fallback: 'from-pink-200 via-rose-100 to-amber-100',
  },
  {
    title: 'SmileCare Dental',
    description:
      'Dental clinic website focused on trust, responsive design, and accessibility.',
    link: 'https://smilecare-dental-snowy.vercel.app/',
    image: '/projects/02-smilecare-dental.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    chipBg: 'bg-sky-50 text-sky-700 border-sky-100',
    fallback: 'from-sky-200 via-cyan-100 to-teal-100',
  },
  {
    title: 'IT Helpdesk System',
    description:
      'Simple helpdesk management system for tracking support requests, with smooth UI animations.',
    link: 'https://youcancallmefah.github.io/it-helpdesk-system/',
    image: '/projects/03-it-helpdesk.png',
    tags: ['JavaScript', 'jQuery', 'TweenMax'],
    chipBg: 'bg-amber-50 text-amber-700 border-amber-100',
    fallback: 'from-amber-200 via-yellow-100 to-orange-100',
  },
  {
    title: 'User Management Dashboard',
    description:
      'Dashboard UI for managing users — connected to a RESTful API with full CRUD functionality.',
    link: 'https://user-management-dashboard-nine-phi.vercel.app/',
    image: '/projects/04-user-dashboard.png',
    tags: ['React', 'REST API', 'CRUD'],
    chipBg: 'bg-violet-50 text-violet-700 border-violet-100',
    fallback: 'from-violet-200 via-indigo-100 to-purple-100',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Projects() {
  return (
    <section id="projects" className="section relative overflow-hidden bg-gradient-to-b from-white via-pastel-rose/20 to-white">
      <div className="container-px mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">Selected work</span>
            <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              Projects I'm <span className="text-gradient">proud of.</span>
            </h2>
          </div>
          <a
            href="https://github.com/Youcancallmefah"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            View all on GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-6 sm:grid-cols-2"
        >
          {projects.map((p, idx) => (
            <motion.a
              variants={item}
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-violet/30 hover:shadow-soft-lg"
            >
              {/* visual header — real screenshot */}
              <div className={`relative h-56 overflow-hidden bg-gradient-to-br ${p.fallback}`}>
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                {/* soft gradient overlay for readability of badges */}
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/25 via-transparent to-transparent" />

                <div className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow-soft backdrop-blur transition-transform duration-300 group-hover:rotate-45 group-hover:bg-brand-gradient group-hover:text-white">
                  <ArrowUpRight size={16} />
                </div>
                <div className="absolute bottom-4 left-5 flex items-center gap-2 text-xs font-semibold text-ink-900">
                  <span className="rounded-full bg-white/90 px-2 py-0.5 backdrop-blur">0{idx + 1}</span>
                  <span className="rounded-full bg-white/90 px-2 py-0.5 uppercase tracking-[0.18em] backdrop-blur">Live</span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-ink-900 transition-colors group-hover:text-brand-violet">
                  {p.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                  {p.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-3 py-1 text-[11px] font-medium ${p.chipBg}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
