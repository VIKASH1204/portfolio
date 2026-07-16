import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/data'

function useTypingRotator(words, typingSpeed = 60, pause = 1400) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        )
      }, deleting ? typingSpeed / 2 : typingSpeed)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typingSpeed, pause])

  return text
}

function DeveloperIllustration() {
  return (
    <svg viewBox="0 0 480 400" className="w-full max-w-md mx-auto" role="img" aria-label="Developer workspace illustration">
      <defs>
        <linearGradient id="heroGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4F46E5" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect x="40" y="60" width="400" height="260" rx="20" className="fill-surface-light dark:fill-surface-dark" stroke="currentColor" strokeOpacity="0.08" />
      <rect x="40" y="60" width="400" height="34" rx="20" fill="url(#heroGrad)" opacity="0.9" />
      <circle cx="62" cy="77" r="5" fill="white" opacity="0.9" />
      <circle cx="80" cy="77" r="5" fill="white" opacity="0.7" />
      <circle cx="98" cy="77" r="5" fill="white" opacity="0.5" />

      <rect x="66" y="118" width="140" height="10" rx="5" fill="url(#heroGrad)" />
      <rect x="66" y="140" width="220" height="8" rx="4" className="fill-current text-border-light dark:text-border-dark" />
      <rect x="66" y="158" width="180" height="8" rx="4" className="fill-current text-border-light dark:text-border-dark" />
      <rect x="66" y="176" width="200" height="8" rx="4" className="fill-current text-border-light dark:text-border-dark" />

      <rect x="66" y="206" width="348" height="94" rx="12" className="fill-bg-light dark:fill-bg-dark" stroke="url(#heroGrad)" strokeWidth="1.5" />
      <rect x="86" y="226" width="60" height="8" rx="4" fill="url(#heroGrad)" opacity="0.8" />
      <rect x="86" y="244" width="140" height="8" rx="4" className="fill-current text-border-light dark:text-border-dark" />
      <rect x="86" y="262" width="100" height="8" rx="4" className="fill-current text-border-light dark:text-border-dark" />
      <rect x="86" y="280" width="170" height="8" rx="4" className="fill-current text-border-light dark:text-border-dark" />

      <motion.circle
        cx="392"
        cy="252"
        r="16"
        fill="url(#heroGrad)"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export default function Hero() {
  const roleText = useTypingRotator(profile.roles)

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-glow pointer-events-none" />

      <div className="section grid lg:grid-cols-2 gap-16 items-center relative">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">Portfolio</span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1]">
            Hi, I&apos;m {profile.name}
          </h1>
          <p className="mt-4 h-8 font-mono text-lg sm:text-xl text-accent">
            {roleText}
            <span className="animate-blink">|</span>
          </p>
          <p className="mt-6 text-base sm:text-lg text-muted-light dark:text-muted-dark max-w-xl">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-primary">
              View Projects
              <ArrowRight size={16} />
            </a>
            <a href={profile.resumeUrl} download className="btn-secondary">
              <Download size={16} />
              Download Resume
            </a>
            <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-secondary">
              <Mail size={16} />
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <DeveloperIllustration />
        </motion.div>
      </div>
    </section>
  )
}
