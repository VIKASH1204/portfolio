import { motion } from 'framer-motion'
import {
  SiJavascript,
  SiPython,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
} from 'react-icons/si'

import {
  FaJava,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa'

import { Terminal } from 'lucide-react'
import { skills } from '../data/data'

const iconMap = {
  Java: FaJava,
  Python: SiPython,
  C: Terminal,
  'C++': Terminal,
  HTML5: FaHtml5,
  CSS3: FaCss3Alt,
  JavaScript: SiJavascript,
  'React.js': SiReact,
  'Node.js': SiNodedotjs,
  'Express.js': SiExpress,
  MongoDB: SiMongodb,
  MySQL: SiMysql,
  Git: FaGitAlt,
  GitHub: FaGithub,
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        className="section-eyebrow"
      >
        Skills
      </motion.span>

      <h2 className="section-title">
        Technologies I work with
      </h2>

      <p className="section-subtitle">
        A focused toolkit for building end-to-end applications—from data structures
        to production-ready interfaces.
      </p>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: groupIndex * 0.08 }}
            className="card p-6"
          >
            <h3 className="font-mono text-xs tracking-widest uppercase text-muted-light dark:text-muted-dark mb-5">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {group.items.map((item) => {
                const Icon = iconMap[item]

                return (
                  <div
                    key={item}
                    className="group flex items-center gap-2 rounded-xl border border-border-light dark:border-border-dark px-3.5 py-2.5 text-sm font-medium hover:border-accent/50 hover:-translate-y-0.5 hover:shadow-soft transition-all duration-200"
                  >
                    {Icon && (
                      <Icon
                        size={16}
                        className="text-muted-light dark:text-muted-dark group-hover:text-accent transition-colors"
                      />
                    )}
                    {item}
                  </div>
                )
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}