# Vikash M — Portfolio

A premium, minimal, recruiter-friendly developer portfolio built with React 19, Vite, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — `vercel.json` is already included for correct SPA routing on the 404 page.

Alternatively, with the Vercel CLI:

```bash
npm i -g vercel
vercel
```

## Before you go live — replace these placeholders

- **Resume**: add your real PDF at `public/resume.pdf` (the Navbar and Hero "Download Resume" buttons link to `/resume.pdf`).
- **Live Demo links**: `src/data/data.js` → `projects[].demo` currently points to `#`. Add your deployed project URLs.
- **GitHub repo links**: update `projects[].github`, and `profile.github` / `profile.linkedin` in `src/data/data.js` with your real profile URLs.
- **Contact form**: the form currently opens the visitor's email client via a `mailto:` link (no backend needed). To capture submissions instead, wire the `handleSubmit` function in `src/components/Contact.jsx` to a service like Formspree, EmailJS, or your own API.
- **Canonical URL / Open Graph**: update the URLs in `index.html` (`og:url`, `canonical`) once you have your live domain.

## Project structure

```
src/
  components/   Reusable UI sections (Navbar, Hero, About, Skills, Experience, Projects,
                Education, Certificates, Contact, Footer, ScrollToTop, ThemeToggle, ...)
  pages/        Home.jsx, NotFound.jsx
  hooks/        useTheme, useActiveSection
  data/         data.js — single source of truth for all content
  index.css     Tailwind layers + design tokens
  App.jsx       Routing + layout shell
  main.jsx      Entry point
```

## Notes

- Dark/light mode is persisted to `localStorage` and respects the visitor's OS preference on first visit.
- Active nav-link highlighting uses `IntersectionObserver` (no scroll-event thrashing).
- Reduced-motion preference is respected globally via CSS.
- All content lives in `src/data/data.js` — update your details there and every section updates automatically.
