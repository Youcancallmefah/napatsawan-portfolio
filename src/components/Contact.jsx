import { motion } from 'framer-motion'
import { Mail, Github, ArrowUpRight } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-px mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl px-8 py-16 text-white shadow-soft-lg sm:px-14 sm:py-20"
          style={{
            backgroundImage:
              'linear-gradient(135deg, #4f46e5 0%, #8b5cf6 40%, #ec4899 80%, #f59e0b 100%)',
          }}
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-white/15 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:22px_22px]" />

          <div className="relative mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white backdrop-blur">
              Get in touch
            </span>
            <h2 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Let's build something <span className="text-white/70">thoughtful.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80">
              I'm currently open to frontend developer opportunities. Feel free to
              reach out — I'd love to hear from you.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="mailto:napatsawan.san18@gmail.com"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-ink-900 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                <Mail size={16} className="text-brand-violet" />
                napatsawan.san18@gmail.com
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="https://github.com/Youcancallmefah"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/20"
              >
                <Github size={16} />
                @Youcancallmefah
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
