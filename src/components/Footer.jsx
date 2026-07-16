import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../data/data'

export default function Footer() {
  return (
    <footer className="border-t border-border-light dark:border-border-dark">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-light dark:text-muted-dark text-center sm:text-left">
          Designed &amp; Developed by {profile.name}
          <br className="sm:hidden" />
          <span className="hidden sm:inline"> · </span>
          © {new Date().getFullYear()} All Rights Reserved.
        </p>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:border-accent/50 hover:text-accent transition"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:border-accent/50 hover:text-accent transition"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:border-accent/50 hover:text-accent transition"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
