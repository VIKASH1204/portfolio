import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { certificates } from '../data/data'

export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <span className="section-eyebrow">Certificates</span>
      <h2 className="section-title">Certifications</h2>

      <div className="mt-12 grid sm:grid-cols-3 gap-6">
        {certificates.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
            className="card p-6 flex items-start gap-4 hover:border-accent/40 transition-colors"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft dark:bg-accent/10 text-accent">
              <Award size={18} />
            </div>
            <div>
              <h3 className="text-base font-semibold leading-snug">{cert.title}</h3>
              <p className="mt-1 text-sm text-muted-light dark:text-muted-dark">{cert.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
