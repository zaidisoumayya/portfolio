import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-8xl font-bold text-gradient font-display"
      >
        404
      </motion.h1>
      <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-md">
        Oups, la page que vous cherchez n'existe pas. Retournons à l'accueil.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-pink-gradient text-white font-semibold text-sm shadow-glow hover:scale-105 transition-transform"
      >
        Retour à l'accueil
      </Link>
    </section>
  )
}
