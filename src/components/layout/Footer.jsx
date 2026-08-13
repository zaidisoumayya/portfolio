import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import { FaWhatsapp, FaInstagram } from 'react-icons/fa'
import { profile } from '../../data/profile.js'

const socials = [
  { icon: FiGithub, href: profile.github, label: 'GitHub' },
  { icon: FiLinkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: FaInstagram, href: profile.instagram, label: 'Instagram' },
  { icon: FaWhatsapp, href: profile.whatsapp, label: 'WhatsApp' },
  { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-primary/10 mt-10">
      <div className="section-container py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <a href="#home" className="flex items-center justify-center md:justify-start gap-2.5 text-2xl font-display font-bold text-dark dark:text-white">
            <img src="/portfolio/logo.jpg" alt="CoderSM logo" className="w-9 h-9 rounded-full object-cover ring-2 ring-primary/40" />
            Coder<span className="text-primary">SM</span>
          </a>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 max-w-xs">
            Développeuse Full Stack Junior — je conçois des expériences web propres et modernes.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {socials.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="cursor-pointer w-11 h-11 rounded-full glass flex items-center justify-center text-primary hover:bg-primary hover:text-white hover:scale-110 transition-all duration-300"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
      <div className="border-t border-primary/10 py-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Soumayya Zaidi — CoderSM. Conçu et développé avec React, Tailwind CSS & Framer Motion.
      </div>
    </footer>
  )
}
