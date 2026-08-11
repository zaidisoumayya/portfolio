import { FiBriefcase } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle.jsx'
import Reveal from '../ui/Reveal.jsx'
import { experience } from '../../data/profile.js'

export default function Experience() {
  return (
    <section id="experience" className="relative py-24">
      <div className="section-container">
        <SectionTitle eyebrow="Expérience" title="Mon parcours professionnel" subtitle="Stages et expériences de terrain qui ont façonné mes compétences." />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-primary-200 to-transparent" />

          <div className="space-y-10">
            {experience.map((exp, i) => (
              <Reveal key={exp.title} delay={i * 0.15} x={-20} y={0}>
                <div className="relative pl-16">
                  <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-pink-gradient flex items-center justify-center text-white shadow-glow">
                    <FiBriefcase />
                  </div>
                  <div className="glass-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="text-lg font-semibold text-dark dark:text-white">{exp.title}</h3>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">
                        {exp.type}
                      </span>
                    </div>
                    <p className="text-sm text-primary font-medium mb-1">{exp.company} · {exp.period}</p>
                    <ul className="mt-3 space-y-2">
                      {exp.points.map((p) => (
                        <li key={p} className="text-sm text-gray-500 dark:text-gray-400 flex gap-2">
                          <span className="text-primary mt-1.5">●</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
