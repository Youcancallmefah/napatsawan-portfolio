import { motion } from 'framer-motion'
import {
  Code2,
  Palette,
  FileCode2,
  Component,
  Plug,
  GitBranch,
  Lightbulb,
  Search,
  Users,
  MessageCircle,
} from 'lucide-react'

const frontend = [
  { name: 'HTML',       icon: FileCode2, tint: 'bg-pastel-peach',    fg: 'text-orange-600' },
  { name: 'CSS',        icon: Palette,   tint: 'bg-pastel-sky',      fg: 'text-sky-600' },
  { name: 'JavaScript', icon: Code2,     tint: 'bg-pastel-butter',   fg: 'text-amber-600' },
  { name: 'React',      icon: Component, tint: 'bg-pastel-mint',     fg: 'text-teal-600' },
  { name: 'REST API',   icon: Plug,      tint: 'bg-pastel-lavender', fg: 'text-violet-600' },
  { name: 'GitHub',     icon: GitBranch, tint: 'bg-pastel-rose',     fg: 'text-pink-600' },
]

const professional = [
  { name: 'Problem Solving',     icon: Lightbulb,     tint: 'bg-pastel-butter',   fg: 'text-amber-600' },
  { name: 'Attention to Detail', icon: Search,        tint: 'bg-pastel-sky',      fg: 'text-sky-600' },
  { name: 'Teamwork',            icon: Users,         tint: 'bg-pastel-mint',     fg: 'text-teal-600' },
  { name: 'Communication',       icon: MessageCircle, tint: 'bg-pastel-lavender', fg: 'text-violet-600' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

function SkillGrid({ items }) {
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      className="grid grid-cols-2 gap-3 sm:grid-cols-3"
    >
      {items.map(({ name, icon: Icon, tint, fg }) => (
        <motion.li
          variants={item}
          key={name}
          className="group flex items-center gap-3 rounded-xl border border-ink-100 bg-white px-4 py-3.5 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-violet/30 hover:shadow-soft-lg"
        >
          <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${tint} ${fg} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
            <Icon size={16} />
          </span>
          <span className="text-sm font-medium text-ink-800">{name}</span>
        </motion.li>
      ))}
    </motion.ul>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section relative overflow-hidden bg-gradient-to-b from-white via-pastel-lavender/30 to-white">
      <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-pastel-peach/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-20 h-72 w-72 rounded-full bg-pastel-sky/60 blur-3xl" />
      <div className="container-px relative mx-auto max-w-6xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">Skills</span>
          <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
            Tools & strengths I use <span className="text-gradient">every day.</span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">
              Frontend
            </h3>
            <SkillGrid items={frontend} />
          </div>
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-ink-500">
              Professional Skills
            </h3>
            <SkillGrid items={professional} />
          </div>
        </div>
      </div>
    </section>
  )
}
