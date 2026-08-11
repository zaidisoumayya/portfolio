import { motion } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const placeholderGradients = {
  prayer: 'from-primary-600 via-primary-400 to-primary-200',
  ecrm: 'from-primary-500 via-primary-400 to-primary-300',
  dental: 'from-primary-300 via-primary-200 to-white',
  erp: 'from-primary-600 via-primary-400 to-primary-200',
  pastry: 'from-primary-400 via-primary-300 to-primary-100',
}

export default function ProjectCard({ project, index }) {
  const gradient = placeholderGradients[project.image] || 'from-primary-400 to-primary-200'

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 2) * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="glass-card overflow-hidden group"
    >
      <div className="h-52 relative overflow-hidden">
  <img
    src={project.image}
    alt={project.title}
    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
  />

  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
    <span className="text-white text-2xl font-semibold text-center px-4">
      {project.title}
    </span>
  </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer w-11 h-11 rounded-full bg-white/90 text-primary flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="Live demo"
          >
            <FiExternalLink />
          </a>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer w-11 h-11 rounded-full bg-white/90 text-primary flex items-center justify-center hover:scale-110 transition-transform"
            aria-label="GitHub repository"
          >
            <FiGithub />
          </a>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-semibold text-dark dark:text-white mb-2">{project.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-medium px-3 py-1 rounded-full bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-4 text-sm font-semibold">
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="cursor-pointer inline-flex items-center gap-1.5 text-primary hover:underline">
            <FiExternalLink /> Voir la démo
          </a>
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="cursor-pointer inline-flex items-center gap-1.5 text-gray-500 dark:text-gray-400 hover:text-primary">
            <FiGithub /> GitHub
          </a>
        </div>
      </div>
    </motion.div>
  )
}
