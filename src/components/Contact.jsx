import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Send, Linkedin, Github, CheckCircle2 } from 'lucide-react'
import { profile } from '../data/data'

const contactItems = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: profile.location, href: null },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <section id="contact" className="section">
      <span className="section-eyebrow">Contact</span>
      <h2 className="section-title">Let&apos;s work together</h2>
      <p className="section-subtitle">
        Have an opportunity or a project in mind? I&apos;d love to hear from you.
      </p>

      <div className="mt-12 grid lg:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-2 flex flex-col gap-4"
        >
          {contactItems.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <div className="card flex items-center gap-4 px-5 py-4 hover:border-accent/40 transition-colors">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-soft dark:bg-accent/10 text-accent">
                  <Icon size={17} />
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wide text-muted-light dark:text-muted-dark">
                    {label}
                  </p>
                  <p className="text-sm font-medium mt-0.5">{value}</p>
                </div>
              </div>
            )
            return href ? (
              <a key={label} href={href}>
                {content}
              </a>
            ) : (
              <div key={label}>{content}</div>
            )
          })}

          <div className="flex gap-3 mt-1">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary flex-1 !py-2.5 text-sm">
              <Linkedin size={15} />
              LinkedIn
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary flex-1 !py-2.5 text-sm">
              <Github size={15} />
              GitHub
            </a>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="lg:col-span-3 card p-6 sm:p-8 flex flex-col gap-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="text-xs font-medium text-muted-light dark:text-muted-dark">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="rounded-xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark px-4 py-2.5 text-sm focus:border-accent outline-none transition"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="text-xs font-medium text-muted-light dark:text-muted-dark">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="rounded-xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark px-4 py-2.5 text-sm focus:border-accent outline-none transition"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-xs font-medium text-muted-light dark:text-muted-dark">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about the opportunity or project..."
              className="resize-none rounded-xl border border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark px-4 py-2.5 text-sm focus:border-accent outline-none transition"
            />
          </div>

          <button type="submit" className="btn-primary self-start">
            {sent ? <CheckCircle2 size={16} /> : <Send size={16} />}
            {sent ? 'Opening your email app…' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
