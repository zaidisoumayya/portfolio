import { FiBookOpen, FiTarget, FiHeart } from 'react-icons/fi'
import SectionTitle from '../ui/SectionTitle.jsx'
import Reveal from '../ui/Reveal.jsx'
import { profile, education } from '../../data/profile.js'

const cards = [
  {
    icon: FiHeart,
    title: 'Mon Histoire',
    text: profile.story,
  },
  {
    icon: FiBookOpen,
    title: 'Formation',
    text: `${education[0].degree} — ${education[0].school} (${education[0].period}).`,
  },
  {
    icon: FiTarget,
    title: 'Objectifs de Carrière',
    text: profile.goals,
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="section-container">
        <SectionTitle eyebrow="À Propos" title="Apprenez à me connaître" subtitle="Un peu plus sur qui je suis, d'où je viens, et où je veux aller." />

        <div className="grid md:grid-cols-3 gap-8">
          {cards.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <div className="glass-card p-8 h-full hover:-translate-y-2 transition-transform duration-300">
                <div className="w-12 h-12 rounded-2xl bg-pink-gradient flex items-center justify-center text-white text-xl mb-6 shadow-glow">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold text-dark dark:text-white mb-3">{title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
