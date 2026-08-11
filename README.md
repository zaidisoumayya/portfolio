# Soumayya Zaidi (CoderSM) — Portfolio Website

A modern, premium, production-ready developer portfolio for Soumayya Zaidi (CoderSM), built with React 19, Vite, Tailwind CSS, React Router, and Framer Motion. Includes a matching downloadable, ATS-friendly CV.

## ✨ Features

- Elegant pink & white theme with soft-pink accents, glassmorphism cards
- Dark / Light mode with persisted preference
- Hero typing effect, scroll-reveal animations, animated gradient background
- Custom pink cursor on desktop
- Fully responsive (mobile → desktop)
- Sections: Hero, About, Skills, Projects, Experience, Education, Certificates, Contact
- Downloadable, ATS-friendly CV (`/public/Soumayya_Zaidi_CV.pdf`)
- SEO meta tags, Open Graph, robots.txt
- Clean, reusable component structure
- Ready to deploy on Vercel

## 🧰 Tech Stack

- React 19 + Vite 6
- Tailwind CSS 3
- React Router DOM 6
- Framer Motion 11
- React Icons

## 📁 Folder Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── Soumayya_Zaidi_CV.pdf
├── src/
│   ├── components/
│   │   ├── layout/        # Navbar, Footer
│   │   ├── sections/      # Hero, About, Skills, Projects, Experience, EducationCertificates, Contact
│   │   └── ui/             # Button, SectionTitle, Reveal, ProjectCard, CustomCursor, AnimatedBackground
│   ├── context/            # ThemeContext (dark/light mode)
│   ├── data/                # profile.js — single source of truth for content
│   ├── hooks/               # useTypingEffect
│   ├── pages/                # Home, NotFound
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── vite.config.js
└── vercel.json
```

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🏗️ Build

```bash
npm run build
npm run preview
```

## ☁️ Deploy on Vercel

1. Push this repo to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite**. Build command: `npm run build`. Output dir: `dist`.
4. Deploy — `vercel.json` already handles SPA routing rewrites.

## ✏️ Customize

All personal content (name, bio, skills, projects, experience, education, certificates, social links) lives in **`src/data/profile.js`** — edit that single file to update the whole site.

The hero photo currently uses the CoderSM logo (`public/logo.jpg`). Swap that file with a real photo (or a new logo) to change it — the `<img>` reference is in `src/components/sections/Hero.jsx`.

To swap the CV, replace `public/Soumayya_Zaidi_CV.pdf` with your own (keep the same filename, or update the `href` in `Navbar.jsx` and `Hero.jsx`).

## 📄 License

Free to use and customize for your own portfolio.
