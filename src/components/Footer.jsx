import { Github, Mail } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-ink-100 bg-white">
      <div className="container-px mx-auto max-w-6xl py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-sm font-bold text-white shadow-soft">
              N
            </span>
            <div>
              <p className="text-sm font-semibold text-ink-900">Napatsawan Sansawas</p>
              <p className="text-xs text-ink-500">Frontend Developer</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="mailto:napatsawan.san18@gmail.com"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-100 text-ink-600 transition-all hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
            <a
              href="https://github.com/Youcancallmefah"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-100 text-ink-600 transition-all hover:-translate-y-0.5 hover:border-brand-violet hover:text-brand-violet"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
          </div>

          <p className="text-xs text-ink-500">
            © {year} Napatsawan Sansawas. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
