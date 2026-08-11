import { motion } from 'framer-motion'
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaLaravel, FaGitAlt, FaMobileAlt,
} from 'react-icons/fa'
import { SiMysql } from 'react-icons/si'
import { FiCode } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle.jsx'
import Reveal from '../ui/Reveal.jsx'
import { skills } from '../../data/profile.js'

const iconMap = {
  html: FaHtml5,
  css: FaCss3Alt,
  js: FaJs,
  react: FaReact,
  php: FaPhp,
  laravel: FaLaravel,
  mysql: SiMysql,
  git: FaGitAlt,
  responsive: FaMobileAlt,
  api: FiCode,
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="section-container">
        <SectionTitle
          eyebrow="Compétences"
          title="Technologies que je maîtrise"
          subtitle="Un mélange d'élégance front-end et de solidité back-end, en constante progression."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => {
            const Icon = iconMap[skill.icon] || FiCode
            return (
              <Reveal key={skill.name} delay={(i % 3) * 0.1}>
                <div className="glass-card p-6 hover:-translate-y-1.5 transition-transform duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary text-xl">
                      <Icon />
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark dark:text-white">{skill.name}</h3>
                      <span className="text-xs text-gray-400">{skill.level}%</span>
                    </div>
                  </div>
                  <div className="h-2 w-full rounded-full bg-primary-50 dark:bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                      className="h-full rounded-full bg-pink-gradient"
                    />
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
