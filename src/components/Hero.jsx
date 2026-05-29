import { motion } from 'framer-motion'
import { ArrowRight, Download, Github, Sparkles } from 'lucide-react'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay: i * 0.1 },
  }),
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40 lg:pt-48">
      {/* soft pastel backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 left-1/4 h-96 w-[34rem] -translate-x-1/2 rounded-full bg-pastel-lavender/80 blur-3xl animate-blob" />
        <div className="absolute -top-10 right-0 h-80 w-80 rounded-full bg-pastel-peach/80 blur-3xl animate-blob" />
        <div className="absolute top-56 left-10 h-72 w-72 rounded-full bg-pastel-sky/70 blur-3xl animate-blob" />
        <div className="absolute top-72 right-1/4 h-72 w-72 rounded-full bg-pastel-rose/70 blur-3xl animate-blob" />
      </div>

      <div className="container-px mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-brand-violet/20 bg-white/80 px-4 py-1.5 text-xs font-medium text-ink-700 shadow-sm backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-teal opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-teal" />
            </span>
            <Sparkles size={14} className="text-brand-violet" />
            Available for frontend opportunities
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="text-5xl font-bold leading-[1.05] text-ink-900 sm:text-6xl lg:text-7xl"
          >
            Napatsawan
            <br />
            <span className="text-gradient">Sansawas.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-lg"
          >
            Frontend Developer transitioning from data-driven operations with strong
            problem-solving and professional experience.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={3}
            className="mt-10 flex flex-wrap items-center justify-center gap-3"
          >
            <a href="#projects" className="btn-primary group">
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="/Resume_napatsawan.pdf"
              download="Napatsawan_Sansawas_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary group"
            >
              <Download size={16} />
              Download Resume
            </a>
            <a
              href="https://github.com/Youcancallmefah"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group"
            >
              <Github size={16} />
              GitHub Profile
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-20 flex justify-center"
          >
            <div className="flex flex-col items-center gap-2 text-ink-400">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em]">
                Scroll
              </span>
              <span className="h-10 w-px animate-pulse bg-ink-300" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
