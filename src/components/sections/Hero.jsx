import { motion } from 'framer-motion'
import { FiDownload, FiMail, FiArrowDown } from 'react-icons/fi'
import { useTypingEffect } from '../../hooks/useTypingEffect.js'
import { profile } from '../../data/profile.js'
import Button from '../ui/Button.jsx'

export default function Hero() {
  const typed = useTypingEffect(profile.taglineWords)

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <div className="section-container grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-primary text-xs font-semibold tracking-wide mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Ouverte aux nouvelles opportunités
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-dark dark:text-white">
            Salut, je suis <span className="text-gradient">{profile.name}</span>
          </h1>

          <div className="mt-4 text-xl sm:text-2xl font-medium text-gray-600 dark:text-gray-300 h-9">
            <span>{typed}</span>
            <span className="type-caret h-6 align-middle" />
          </div>

          <p className="mt-6 text-gray-500 dark:text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button as="a" href="/Soumayya_Zaidi_CV.pdf" download variant="primary" icon={FiDownload}>
              Télécharger le CV
            </Button>
            <Button as="a" href="#contact" variant="outline" icon={FiMail}>
              Me Contacter
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              ['5', 'Projets'],
              ['3', 'Stages'],
              ['10+', 'Technologies'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-gradient">{value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 sm:w-96 sm:h-96">
            <div className="absolute inset-0 rounded-[2.5rem] bg-pink-gradient blur-2xl opacity-40 animate-float" />
            <div className="relative w-full h-full rounded-[2.5rem] glass-card p-3 animate-float">
              <div className="w-full h-full rounded-[2rem] bg-black flex items-center justify-center overflow-hidden">
                <img
                  src="/portfolio/logo.jpg"
                  alt="CoderSM — Soumayya Zaidi logo"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 glass-card px-4 py-3 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
              <span className="text-xs font-semibold text-dark dark:text-white">Ouverte aux opportunités</span>
            </div>
            <div className="absolute -top-5 -right-5 glass-card px-4 py-3">
              <span className="text-xs font-semibold text-primary">React · Laravel</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        className="cursor-pointer absolute bottom-8 left-1/2 -translate-x-1/2 text-primary"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <FiArrowDown size={22} />
      </motion.a>
    </section>
  )
}
