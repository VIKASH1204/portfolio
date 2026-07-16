import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education } from '../data/data'

export default function Education() {
  return (
    <section id="education" className="section">
      <span className="section-eyebrow">Education</span>
      <h2 className="section-title">Academic background</h2>

      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="card p-6 flex flex-col"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft dark:bg-accent/10 text-accent mb-4">
              <GraduationCap size={18} />
            </div>
            <h3 className="text-base font-semibold leading-snug">{edu.degree}</h3>
            {edu.institution && (
              <p className="mt-1.5 text-sm text-accent font-medium">{edu.institution}</p>
            )}
            <span className="mt-4 pill w-fit">{edu.duration}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
