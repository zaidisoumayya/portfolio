import { FiAward, FiBookOpen } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle.jsx'
import Reveal from '../ui/Reveal.jsx'
import { education, certificates } from '../../data/profile.js'

export default function EducationCertificates() {
  return (
    <section id="education" className="relative py-24">
      <div className="section-container grid lg:grid-cols-2 gap-16">
        <div>
          <SectionTitle eyebrow="Formation" title="Parcours académique" center={false} />
          <div className="space-y-6">
            {education.map((edu, i) => (
              <Reveal key={edu.school} delay={i * 0.12}>
                <div className="glass-card p-6 flex gap-5">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-pink-gradient flex items-center justify-center text-white shadow-glow">
                    <FiBookOpen />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark dark:text-white">{edu.degree}</h3>
                    <p className="text-sm text-primary font-medium mt-1">{edu.school}</p>
                    <p className="text-xs text-gray-400 mt-1">{edu.period}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">{edu.details}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div id="certificates">
          <SectionTitle eyebrow="Certificats" title="Apprentissage continu" center={false} />
          <div className="grid sm:grid-cols-2 gap-5">
            {certificates.map((cert, i) => (
              <Reveal key={cert.title} delay={i * 0.1}>
                <div className="glass-card p-5 h-full hover:-translate-y-1.5 transition-transform duration-300">
                  <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary mb-4">
                    <FiAward />
                  </div>
                  <h3 className="font-semibold text-sm text-dark dark:text-white leading-snug">{cert.title}</h3>
                  <p className="text-xs text-gray-400 mt-2">{cert.issuer} · {cert.year}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
