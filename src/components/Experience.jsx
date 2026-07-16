import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/data'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <span className="section-eyebrow">Experience</span>
      <h2 className="section-title">Where I&apos;ve worked</h2>
      <p className="section-subtitle">
        Hands-on experience across frontend development and data analysis.
      </p>

      <div className="mt-14 relative">
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border-light dark:bg-border-dark" />

        <div className="flex flex-col gap-10">
          {experience.map((job, i) => (
            <motion.div
              key={job.company}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="relative pl-14"
            >
              <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-accent-gradient text-white shadow-soft">
                <Briefcase size={16} />
              </div>

              <div className="card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">{job.role}</h3>
                  <span className="pill">{job.duration}</span>
                </div>
                <p className="mt-1 text-sm text-accent font-medium">{job.company}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="text-sm text-muted-light dark:text-muted-dark flex gap-2"
                    >
                      <span className="text-accent mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
