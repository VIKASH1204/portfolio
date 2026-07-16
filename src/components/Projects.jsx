import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import { projects } from '../data/data'

function ProjectThumb({ title }) {
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-t-2xl bg-accent-gradient flex items-center justify-center">
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_35%)]" />
      <span className="relative font-display text-xl font-semibold text-white text-center px-6">
        {title}
      </span>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <span className="section-eyebrow">Projects</span>
      <h2 className="section-title">Selected work</h2>
      <p className="section-subtitle">
        A couple of projects that reflect how I approach building real, usable products.
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="card overflow-hidden flex flex-col hover:-translate-y-1 hover:shadow-soft transition-transform duration-300"
          >
            <ProjectThumb title={project.title} />

            <div className="flex flex-col flex-1 p-6">
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="mt-2 text-sm text-muted-light dark:text-muted-dark">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>

              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="text-xs text-muted-light dark:text-muted-dark flex items-center gap-1.5"
                  >
                    <span className="h-1 w-1 rounded-full bg-accent shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary flex-1 !py-2.5 text-sm"
                >
                  <Github size={15} />
                  Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary flex-1 !py-2.5 text-sm"
                >
                  <ExternalLink size={15} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
