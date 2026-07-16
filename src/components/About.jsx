import { motion } from 'framer-motion'
import { Code2, Sparkles, GraduationCap } from 'lucide-react'
import { profile } from '../data/data'

const highlights = [
  { icon: Code2, label: 'Clean, maintainable code' },
  { icon: Sparkles, label: 'Scalable applications' },
  { icon: GraduationCap, label: 'Continuous learner' },
]

export default function About() {
  return (
    <section id="about" className="section">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">About</span>
        <h2 className="section-title">A little about me</h2>

        <div className="mt-10 grid lg:grid-cols-3 gap-10">
          <p className="lg:col-span-2 text-base sm:text-lg leading-relaxed text-muted-light dark:text-muted-dark">
            {profile.about}
          </p>

          <div className="flex flex-col gap-3">
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} className="card flex items-center gap-3 px-4 py-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft dark:bg-accent/10 text-accent">
                  <Icon size={17} />
                </div>
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
