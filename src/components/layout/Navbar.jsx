import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMenu, FiX, FiSun, FiMoon, FiDownload } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext.jsx'
import { profile } from '../../data/profile.js'

const links = [
  { label: 'Accueil', href: '#home' },
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Projets', href: '#projects' },
  { label: 'Expérience', href: '#experience' },
  { label: 'Formation', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 glass shadow-sm' : 'py-5 bg-transparent'
      }`}
    >
      <nav className="section-container flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 text-2xl font-display font-bold text-dark dark:text-white">
          <img src="/portfolio/logo.jpg" alt="CoderSM logo" className="w-9 h-9 rounded-full object-cover ring-2 ring-primary/40" />
          Coder<span className="text-primary">SM</span>
        </a>

        <ul className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="cursor-pointer w-10 h-10 rounded-full glass flex items-center justify-center text-primary hover:scale-110 transition-transform"
          >
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </button>
          <a
            href="/Soumayya_Zaidi_CV.pdf"
            download
            className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-pink-gradient text-white text-sm font-semibold shadow-glow hover:scale-105 transition-transform"
          >
            <FiDownload /> CV
          </a>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary"
          >
            {theme === 'light' ? <FiMoon /> : <FiSun />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-primary text-xl"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden glass mx-4 mt-3 rounded-2xl"
          >
            <ul className="flex flex-col p-4 gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="/Soumayya_Zaidi_CV.pdf"
                  download
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-pink-gradient text-white font-semibold text-sm"
                >
                  <FiDownload /> Télécharger le CV
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
