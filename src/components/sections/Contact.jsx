import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub, FiSend, FiCheck } from 'react-icons/fi'
import { FaWhatsapp, FaInstagram } from 'react-icons/fa'
import SectionTitle from '../ui/SectionTitle.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'
import { profile } from '../../data/profile.js'

const infoItems = [
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/soumayya-zaidi', href: profile.linkedin },
  { icon: FiGithub, label: 'GitHub', value: 'github.com/coder-sm', href: profile.github },
  { icon: FaInstagram, label: 'Instagram', value: 'coder.sm.dev', href: profile.instagram },
  { icon: FaWhatsapp, label: 'WhatsApp', value: profile.phone, href: profile.whatsapp },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    // Hook this up to your backend / email service (e.g. EmailJS, Formspree) in production.
    setSent(true)
    setTimeout(() => setSent(false), 4000)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative py-24">
      <div className="section-container">
        <SectionTitle
          eyebrow="Contact"
          title="Discutons de votre projet"
          subtitle="Une opportunité, un stage, un projet en tête ? Ma boîte mail est toujours ouverte."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <Reveal className="lg:col-span-2" x={-20} y={0}>
            <div className="glass-card p-8 h-full flex flex-col gap-6">
              {infoItems.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-primary-50 dark:bg-primary-900/30 flex items-center justify-center text-primary group-hover:bg-pink-gradient group-hover:text-white transition-all duration-300">
                    <Icon />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">{label}</p>
                    <p className="text-sm font-medium text-dark dark:text-white group-hover:text-primary transition-colors">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" x={20} y={0} delay={0.1}>
            <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">Nom</label>
                  <input
                    required
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    className="mt-2 w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-primary/15 focus:border-primary outline-none text-sm text-dark dark:text-white placeholder:text-gray-400 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">Email</label>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    className="mt-2 w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-primary/15 focus:border-primary outline-none text-sm text-dark dark:text-white placeholder:text-gray-400 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-500 dark:text-gray-400">Message</label>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Parlez-moi de votre projet..."
                  className="mt-2 w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-white/5 border border-primary/15 focus:border-primary outline-none text-sm text-dark dark:text-white placeholder:text-gray-400 resize-none transition-colors"
                />
              </div>

              <Button type="submit" variant="primary" icon={sent ? FiCheck : FiSend} className="w-full sm:w-auto">
                {sent ? 'Message envoyé !' : 'Envoyer le message'}
              </Button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-green-500 font-medium"
                >
                  Merci pour votre message — je reviens vers vous très vite ! ✨
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
