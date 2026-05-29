import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-px mx-auto max-w-6xl">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-4"
          >
            <span className="eyebrow">About me</span>
            <h2 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              From healthcare <br />
              operations to <br />
              <span className="text-gradient">frontend code.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-8"
          >
            <p className="text-lg leading-relaxed text-ink-600">
              A Computer Engineering graduate with 4 years of professional experience in
              hospital service and data operations. Driven by a desire for long-term
              career advancement and a passion to realign with my academic background, I
              am transitioning into a dedicated Programming and Frontend Developer role.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-ink-600">
              Recently, I have actively developed practical skills in building modern web
              applications using React and Tailwind CSS. I am ready to bring my workplace
              maturity, high attention to detail from healthcare operations, and strong
              programming foundations to deliver exceptional user experiences.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3">
              <Stat value="4 yrs" label="Hospital service & data operations" color="from-brand-indigo to-brand-violet" />
              <Stat value="B.Eng" label="Computer Engineering graduate" color="from-brand-violet to-brand-pink" />
              <Stat value="React" label="& Tailwind CSS focused" color="from-brand-pink to-brand-amber" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label, color }) {
  return (
    <div className="relative pt-4">
      <div className={`absolute left-0 top-0 h-0.5 w-12 rounded-full bg-gradient-to-r ${color}`} />
      <div className={`bg-gradient-to-r ${color} bg-clip-text text-3xl font-semibold text-transparent`}>
        {value}
      </div>
      <div className="mt-1 text-sm text-ink-500">{label}</div>
    </div>
  )
}
