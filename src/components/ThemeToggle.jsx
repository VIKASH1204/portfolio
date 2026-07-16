import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-border-light dark:border-border-dark hover:border-accent/50 transition"
    >
      {theme === 'dark' ? (
        <Sun size={16} className="text-ink-dark" />
      ) : (
        <Moon size={16} className="text-ink-light" />
      )}
    </button>
  )
}
